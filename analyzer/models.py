from django.db import models
from django.conf import settings

class AnalysisRecord(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True,
        related_name='analysis_records',
    )
    message = models.TextField()
    analysis = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)


class BriefUpdate(models.Model):
    analysis = models.ForeignKey(
        AnalysisRecord,
        on_delete=models.CASCADE,
        related_name='updates',
    )
    message = models.TextField()
    result = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
