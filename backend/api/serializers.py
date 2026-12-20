from rest_framework import serializers
from .models import Enquiry, Feature, Institution, ResourceArticle, SitePage

class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ["id","name","email","institution","role","institution_type","library_size","interests","message","created_at"]
        read_only_fields = ["id","created_at"]
    def validate_interests(self, value):
        if not isinstance(value, list) or len(value) > 12:
            raise serializers.ValidationError("Please select valid areas of interest.")
        return [str(item)[:100] for item in value]

class SitePageSerializer(serializers.ModelSerializer):
    class Meta:
        model = SitePage
        fields = ["slug","title","description","content","updated_at"]

class FeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feature
        fields = ["title","slug","summary","body","category","sort_order"]

class InstitutionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Institution
        fields = ["name","slug","institution_type","summary","story","website_url","logo_url"]

class ResourceArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResourceArticle
        fields = ["title","slug","excerpt","body","category","cover_image_url","published_at"]
