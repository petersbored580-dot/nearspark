from django.db.models import F
from django.http import HttpResponseRedirect
from django.shortcuts import get_object_or_404, render
from django.urls import reverse
from django.views import generic
from django.utils import timezone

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


# class ResultsView(generic.DetailView):
#     model = Question
#     template_name = "savedOps/results.html"


# def vote(request, question_id):
#     question = get_object_or_404(Question, pk=question_id)
#     try:
#         selected_choice = question.choice_set.get(pk=request.POST["choice"])
#     except (KeyError, Choice.DoesNotExist):
#         # Redisplay the question voting form.
#         return render(
#             request,
#             "savedOps/detail.html",
#             {
#                 "question": question,
#                 "error_message": "You didn't select a choice.",
#             },
#         )
#     else:
#         selected_choice.votes = F("votes") + 1
#         selected_choice.save()
#         # Always return an HttpResponseRedirect after successfully dealing
#         # with POST data. This prevents data from being posted twice if a
#         # user hits the Back button.
#         return HttpResponseRedirect(reverse("savedOps:results", args=(question.id,)))