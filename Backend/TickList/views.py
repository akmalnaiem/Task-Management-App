from django.shortcuts import render
from rest_framework import generics
from TickList.models import Task
from TickList.serializers import TaskSerializer

# Create your views here.


# def task(request):
#     return HttpResponse("hi")



class TaskSet(generics.ListCreateAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer

class Delete_Update_Task(generics.RetrieveUpdateDestroyAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    lookup_field = 'pk'