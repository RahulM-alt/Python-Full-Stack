from django import forms  # type: ignore

class UsernameForm(forms.Form):
    username = forms.CharField(max_length=100, label="Enter your username")