from django.urls import path, include
from rest_framework.routers import DefaultRouter
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView, SpectacularRedocView
from . import views

app_name = 'api'

router = DefaultRouter()
router.register(r'Ventas', views.VentaViewSet, basename='ventas')
router.register(r'Productos', views.ProductoViewSet, basename='productos')
router.register(r'Usuarios_empleados', views.EmpleadoViewSet, basename='usuarios-empleados')
router.register(r'Usuarios_terceros', views.TerceroViewSet, basename='usuarios-terceros')
router.register(r'Usuarios_empresa', views.EmpresaViewSet, basename='usuarios-empresa')

urlpatterns = [
    path('', include(router.urls)),
    path('schema/', SpectacularAPIView.as_view(), name='schema'),
    path('docs/', SpectacularSwaggerView.as_view(url_name='api:schema'), name='swagger-ui'),
    path('redoc/', SpectacularRedocView.as_view(url_name='api:schema'), name='redoc'),
]