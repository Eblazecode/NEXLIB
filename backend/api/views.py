from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Enquiry, Feature, Institution, ResourceArticle, SitePage
from .serializers import EnquirySerializer, FeatureSerializer, InstitutionSerializer, ResourceArticleSerializer, SitePageSerializer

class HealthView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    def get(self, request):
        return Response({"service":"NEXLIB API","status":"ok","version":"0.1.0"})

class EnquiryCreateView(generics.CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
    permission_classes = [AllowAny]
    authentication_classes = []

class PublishedPageView(generics.RetrieveAPIView):
    queryset = SitePage.objects.filter(is_published=True)
    serializer_class = SitePageSerializer
    lookup_field = "slug"
    permission_classes = [AllowAny]
    authentication_classes = []

class PublishedFeatureListView(generics.ListAPIView):
    queryset = Feature.objects.filter(is_published=True)
    serializer_class = FeatureSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

class PublishedInstitutionListView(generics.ListAPIView):
    queryset = Institution.objects.filter(is_published=True, is_approved_for_publication=True)
    serializer_class = InstitutionSerializer
    permission_classes = [AllowAny]
    authentication_classes = []

class PublishedResourceListView(generics.ListAPIView):
    queryset = ResourceArticle.objects.filter(is_published=True)
    serializer_class = ResourceArticleSerializer
    permission_classes = [AllowAny]
    authentication_classes = []
