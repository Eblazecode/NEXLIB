from rest_framework import serializers
from .models import Enquiry

class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ["id","name","email","institution","role","institution_type","library_size","interests","message","created_at"]
        read_only_fields = ["id","created_at"]
    def validate_interests(self, value):
        if not isinstance(value, list) or len(value) > 12:
            raise serializers.ValidationError("Please select valid areas of interest.")
        return [str(item)[:100] for item in value]
