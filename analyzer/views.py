from .models import AnalysisRecord
from django.db.migrations import serializer
from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.views import APIView
from google.genai.errors import APIError
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.generics import CreateAPIView, ListAPIView

from .serializers import AnalyzerSerializer, AnalysisRecordSerializer, RegisterSerializer
from .services import analyze_message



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
        return AnalysisRecord.objects.filter(owner=self.request.user).order_by('-created_at', 'id')

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.auth.delete()
        return Response(status=204)

class RegisterView(CreateAPIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    serializer_class = RegisterSerializer