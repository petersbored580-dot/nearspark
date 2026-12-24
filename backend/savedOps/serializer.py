from rest_framework import serializers
from .models import OpportunityCard
class ReactSerializer(serializers.ModelSerializer):
    class Meta:
        model = OpportunityCard
        fields = ['id', 'name', 'location', 'online', 'occuring', 'created']