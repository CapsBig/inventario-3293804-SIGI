from rest_framework import serializers
from django.contrib.auth.models import User, Group
from .models import Usuarios_empresa, Usuarios_terceros, Usuarios_empleados, Productos, Ventas, DetalleVenta


# 1. USUARIOS_EMPRESA
class EmpresaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuarios_empresa
        fields = [
            'id', 'razon_social', 'tipo_razon_social', 'tipo_comercio',
            'tipo_identificacion', 'identificacion', 'digito_verificacion',
            'correo', 'direccion', 'contacto'
        ]


# 2. USUARIOS_TERCEROS (Clientes y Proveedores)
class TerceroSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuarios_terceros
        fields = [
            'id', 'tipo_tercero', 'tipo_documento', 'numero_documento',
            'nombre_razon_social', 'telefono', 'correo', 'direccion'
        ]


# 3. USUARIOS_EMPLEADOS (User + PerfilEmpleado + Rol)
class PerfilEmpleadoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Usuarios_empleados
        fields = ['cedula', 'telefono', 'cargo']


class EmpleadoSerializer(serializers.ModelSerializer):
    perfil = PerfilEmpleadoSerializer(required=False)
    rol = serializers.SlugRelatedField(
        many=True,
        slug_field='name',
        queryset=Group.objects.all(),
        source='groups',
        required=False
    )

    class Meta:
        model = User
        fields = ['id', 'username', 'password', 'first_name', 'last_name', 'email', 'rol', 'perfil']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        perfil_data = validated_data.pop('perfil', None)
        grupos = validated_data.pop('groups', [])
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        user.groups.set(grupos)
        if perfil_data:
            Usuarios_empleados.objects.create(usuario=user, **perfil_data)
        return user


class ProductoSerializer(serializers.ModelSerializer):
    proveedor_nombre = serializers.ReadOnlyField(source='proveedor.nombre_razon_social')

    class Meta:
        model = Productos
        fields = [
            'id', 'codigo_sku', 'nombre', 'categoria', 'descripcion',
            'precio_venta', 'stock_actual', 'stock_minimo', 'imagen',
            'proveedor', 'proveedor_nombre'
        ]


class DetalleVentaSerializer(serializers.ModelSerializer):
    producto_nombre = serializers.ReadOnlyField(source='producto.nombre')

    class Meta:
        model = DetalleVenta
        fields = ['id', 'producto', 'producto_nombre', 'cantidad', 'precio_unitario', 'subtotal']


class VentaSerializer(serializers.ModelSerializer):
    vendedor_nombre = serializers.ReadOnlyField(source='vendedor.username')
    cliente_nombre = serializers.ReadOnlyField(source='cliente.nombre_razon_social')
    detalles = DetalleVentaSerializer(many=True, read_only=True)

    class Meta:
        model = Ventas
        fields = [
            'id', 'fecha_venta', 'vendedor', 'vendedor_nombre',
            'cliente', 'cliente_nombre', 'metodo_pago', 'total', 'detalles'
        ]
        read_only_fields = ['vendedor']