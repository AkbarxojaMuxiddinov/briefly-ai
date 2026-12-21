"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from django.views.generic import TemplateView
from analyzer.views import AnalyzerView, AnalysisHistoryView, LogoutView, RegisterView, ReplyView, BriefUpdateView, AnalysisDeleteView
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path("api/history/<int:pk>/", AnalysisDeleteView.as_view(), name="analysis-delete"),
    path("api/brief/update/", BriefUpdateView.as_view(), name="brief-update"),
    path("api/reply/", ReplyView.as_view(), name="reply"),
    path("", TemplateView.as_view(template_name="index.html"), name="home"),
    path("login/", TemplateView.as_view(template_name="login.html"), name="login-page"),
    path("register/", TemplateView.as_view(template_name="register.html"), name="register-page"),
    path("history/", TemplateView.as_view(template_name="history.html"), name="history-page"),
    path('admin/', admin.site.urls),
    path("api/analyzer/", AnalyzerView.as_view(), name="analyze"),
    path("api/history/", AnalysisHistoryView.as_view(), name="analysis-history"),
    path("api/login/", obtain_auth_token, name="login"),
    path("api/logout/", LogoutView.as_view(), name="logout"),
    path("api/register/", RegisterView.as_view(), name="register"),
]
