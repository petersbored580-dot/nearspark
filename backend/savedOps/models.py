import datetime

from django.db import models
from django.utils import timezone


class OpportunityCard(models.Model):
	name = models.CharField(max_length=200,default="New Opportunity")
	location = models.CharField(max_length=200,default="")
	online = models.BooleanField(default=False)
	occuring = models.DateTimeField("date occuring", default=timezone.now)
	created = models.DateTimeField("date published", auto_now_add=True)
	def __str__(self):
		return self.name

class React(models.Model):
    name = models.CharField(max_length=30)
    detail = models.CharField(max_length=500)

    def __str__(self):
        return self.name