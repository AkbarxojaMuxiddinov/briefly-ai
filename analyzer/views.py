from .models import AnalysisRecord, BriefUpdate
from django.db.migrations import serializer
from django.shortcuts import get_object_or_404
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from google.genai.errors import APIError
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.generics import CreateAPIView, ListAPIView

from .serializers import AnalyzerSerializer, AnalysisRecordSerializer, RegisterSerializer, ReplyRequestSerializer, BriefUpdateSerializer
from .services import analyze_message, generate_client_reply, generate_brief_update



class AnalyzerView(APIView):
    permission_classes = [IsAuthenticated]
    def post(self,request):
        serializer = AnalyzerSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        message = serializer.validated_data['message']

        try:
            analysis = analyze_message(message, serializer.validated_data.get("language"))
        except (APIError, KeyError):
            return Response({"detail": "AI tahlili hozir mavjud emas."}, status=503)

        if not analysis:
            return Response({"detail": "AI bosh javob qayatradi."}, status=502)

        record = AnalysisRecord.objects.create(owner=request.user, message=message, analysis=analysis)

        return Response({"id": record.id, "analysis": analysis})



class AnalysisHistoryView(ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = AnalysisRecordSerializer

    def get_queryset(self):
        return AnalysisRecord.objects.filter(owner=self.request.user).prefetch_related("updates").order_by('-created_at', 'id')

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.auth.delete()
        return Response(status=204)

class RegisterView(CreateAPIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer


class ReplyView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ReplyRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        record = get_object_or_404(
            AnalysisRecord,
            id=serializer.validated_data['analysis_id'],
            owner=request.user,

        )

        try:
            reply = generate_client_reply(
                record.message,
                record.analysis.get("questions", []),
            )

        except (APIError, KeyError):
            return Response({"detail": "AI service unavailable."}, status=503)

        if not reply:
            return Response({"detail": "Empty reply."}, status=502)

        return Response({"reply": reply})


class BriefUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = BriefUpdateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        record = get_object_or_404(AnalysisRecord, id=data["analysis_id"], owner=request.user)
        try:
            result = generate_brief_update(record.analysis, data["message"], data.get("language"))
        except (APIError, KeyError):
            return Response({"detail": "AI service unavailable."}, status=503)
        if result is None:
            return Response({"detail": "Invalid AI response."}, status=502)

        saved = BriefUpdate.objects.create(analysis=record, message=data["message"], result=result)
        return Response({
            "id": saved.id,
            "analysis_id": record.id,
            "update": saved.result,
            "created_at": saved.created_at,
        }, status=201)


class AnalysisDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        record = get_object_or_404(
            AnalysisRecord,
            pk=pk,
            owner=request.user,
        )
        record.delete()
        return Response(status=204)
