from django.urls import path  # type: ignore
from . import views

urlpatterns = [
    path('', views.user_input_view, name='user_form'),
]