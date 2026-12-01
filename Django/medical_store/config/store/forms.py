from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User
from .models import Medicine


class ManagerSignUpForm(UserCreationForm):
    email = forms.EmailField()
    first_name = forms.CharField(label="Manager Name")

    class Meta:
        model = User
        fields = ["username", "first_name", "email", "password1", "password2"]


class MedicineForm(forms.ModelForm):
    class Meta:
        model = Medicine
        fields = ["name", "stock"]