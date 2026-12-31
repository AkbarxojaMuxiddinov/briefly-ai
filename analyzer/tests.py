from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient

from .models import AnalysisRecord, BriefUpdate


class AnalysisAccessTests(TestCase):
    def setUp(self):
        self.owner = get_user_model().objects.create_user("owner", password="safe-password-123")
        self.other = get_user_model().objects.create_user("other", password="safe-password-123")
        self.record = AnalysisRecord.objects.create(
            owner=self.owner,
            message="Build a website",
            analysis={"summary": "Website", "questions": []},
        )
        self.client = APIClient()

    def test_history_requires_login(self):
        response = self.client.get(reverse("analysis-history"))
        self.assertEqual(response.status_code, 401)

    def test_history_only_shows_own_records(self):
        self.client.force_authenticate(self.other)
        response = self.client.get(reverse("analysis-history"))
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data, [])

    def test_cannot_delete_another_users_record(self):
        self.client.force_authenticate(self.other)
        response = self.client.delete(reverse("analysis-delete", args=[self.record.id]))
        self.assertEqual(response.status_code, 404)
        self.assertTrue(AnalysisRecord.objects.filter(id=self.record.id).exists())

    def test_deleting_own_record_removes_its_updates(self):
        update = BriefUpdate.objects.create(analysis=self.record, message="New request", result={})
        self.client.force_authenticate(self.owner)
        response = self.client.delete(reverse("analysis-delete", args=[self.record.id]))
        self.assertEqual(response.status_code, 204)
        self.assertFalse(BriefUpdate.objects.filter(id=update.id).exists())

    @patch("analyzer.views.analyze_message", return_value={"summary": "Website"})
    def test_analysis_is_saved_for_the_logged_in_user(self, analyze):
        self.client.force_authenticate(self.owner)
        response = self.client.post(reverse("analyze"), {"message": "Build a website"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(AnalysisRecord.objects.get(id=response.data["id"]).owner, self.owner)
        analyze.assert_called_once()
