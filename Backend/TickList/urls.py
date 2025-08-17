from django.urls import path
from . import views



urlpatterns = [
    path("add-task/", views.TaskSet.as_view()),
    path("deleteupdate-task/<int:pk>/", views.Delete_Update_Task.as_view()),
]
