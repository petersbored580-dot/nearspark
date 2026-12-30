from django.db.models import F
from django.http import HttpResponseRedirect
from django.shortcuts import get_object_or_404, render
from django.urls import reverse
from django.views import generic
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import React
from .serializer import ReactSerializer
from django.shortcuts import get_object_or_404

from .models import OpportunityCard


class IndexView(generic.ListView):
    template_name = "savedOps/index.html"
    context_object_name = "latest_card_list"

    def get_queryset(self):
        return OpportunityCard.objects.filter(created__lte=timezone.now()).order_by("-created")[
        	:5
    	]


class DetailView(generic.DetailView):
    model = OpportunityCard
    context_object_name = "card"
    template_name = "savedOps/detail.html"
    def get_queryset(self):
        return OpportunityCard.objects.filter(created__lte=timezone.now())

class ReactView(APIView):
    serializer_class = ReactSerializer

    def get(self, request):
        cards = OpportunityCard.objects.all()
        return Response(ReactSerializer(cards, many=True).data)

    def post(self, request):
        serializer = ReactSerializer(data=request.data)
        if serializer.is_valid(raise_exception=True):
            serializer.save()
            return Response(serializer.data)

    def patch(self, request, pk):
        card = get_object_or_404(OpportunityCard, pk=pk)
        serializer = ReactSerializer(card, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def delete(self, request, pk):
        get_object_or_404(OpportunityCard, pk=pk).delete()
        return Response(status=204)