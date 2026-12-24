import datetime

from django.test import TestCase
from django.urls import reverse
from django.utils import timezone

from .models import OpportunityCard


class QuestionIndexViewTests(TestCase):
	def test_no_cards(self):
		response = self.client.get(reverse("savedOps:index"))
		self.assertEqual(response.status_code, 200)
		self.assertContains(response, "No cards are available.")
		self.assertQuerySetEqual(response.context["latest_card_list"], [])
