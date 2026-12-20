from rest_framework.test import APITestCase
from rest_framework import status
from .models import Enquiry, Feature

class PublicApiTests(APITestCase):
    def test_health_endpoint(self):
        response = self.client.get("/api/health/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "ok")

    def test_demo_enquiry_can_be_submitted(self):
        payload = {
            "name": "Ada Lovelace",
            "email": "ada@example.org",
            "institution": "Example University",
            "role": "Library Director",
            "institution_type": "University / College",
            "library_size": "10,000–50,000 items",
            "interests": ["Library management", "Institutional repository"],
            "message": "We are reviewing our library systems.",
        }
        response = self.client.post("/api/enquiries/", payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Enquiry.objects.count(), 1)
        self.assertEqual(Enquiry.objects.first().institution, "Example University")

    def test_demo_enquiry_requires_core_fields(self):
        response = self.client.post("/api/enquiries/", {"email": "not-an-email"}, format="json")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_only_published_features_are_public(self):
        Feature.objects.create(title="Visible feature", slug="visible-feature", summary="Public summary", is_published=True)
        Feature.objects.create(title="Draft feature", slug="draft-feature", summary="Private draft", is_published=False)
        response = self.client.get("/api/content/features/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["slug"], "visible-feature")
