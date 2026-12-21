from rest_framework import serializers
from .models import AnalysisRecord, BriefUpdate
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password


class AnalyzerSerializer(serializers.Serializer):
    language = serializers.ChoiceField(choices=("uz", "ru"), required=False)
    message = serializers.CharField(max_length=5000)


class SavedBriefUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = BriefUpdate
        fields = ("id", "message", "result", "created_at")


class AnalysisRecordSerializer(serializers.ModelSerializer):
    updates = SavedBriefUpdateSerializer(many=True, read_only=True)

    class Meta:
        model = AnalysisRecord
        fields = ("id", "message", "analysis", "created_at", "updates")

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
        validators=[validate_password],
    )

    class Meta:
        model = User
        fields = ("id", "username", "password")

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class ReplyRequestSerializer(serializers.Serializer):
    analysis_id = serializers.IntegerField(min_value=1)


class BriefUpdateSerializer(AnalyzerSerializer):
    analysis_id = serializers.IntegerField(min_value=1)
