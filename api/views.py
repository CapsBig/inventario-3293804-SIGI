from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from django.contrib.auth.models import User
from .models import Usuarios_empresa, Usuarios_terceros, Productos, Ventas

from .serializers import (
    EmpresaSerializer, TerceroSerializer, EmpleadoSerializer,
    ProductoSerializer, VentaSerializer
)


class EmpresaViewSet(viewsets.ModelViewSet):
    queryset = Usuarios_empresa.objects.all()
    serializer_class = EmpresaSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class TerceroViewSet(viewsets.ModelViewSet):
    queryset = Usuarios_terceros.objects.all()
    serializer_class = TerceroSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class EmpleadoViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = EmpleadoSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class ProductoViewSet(viewsets.ModelViewSet):
    queryset = Productos.objects.all()
    serializer_class = ProductoSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class VentaViewSet(viewsets.ModelViewSet):
    queryset = Ventas.objects.all()
    serializer_class = VentaSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(vendedor=self.request.user)