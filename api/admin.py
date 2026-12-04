from django.contrib import admin
from .models import Usuarios_empresa, Usuarios_terceros, Usuarios_empleados, Productos, Ventas, DetalleVenta

# Register your models here.

@admin.register(Usuarios_empresa)
class UsuariosEmpresaAdmin(admin.ModelAdmin):
    list_display = ('razon_social', 'tipo_comercio', 'identificacion', 'correo')


@admin.register(Usuarios_terceros)
class UsuariosTercerosAdmin(admin.ModelAdmin):
    list_display = ('nombre_razon_social', 'tipo_tercero', 'numero_documento', 'telefono')
    list_filter = ('tipo_tercero',)


@admin.register(Usuarios_empleados)
class UsuariosEmpleadosAdmin(admin.ModelAdmin):
    list_display = ('usuario', 'cedula', 'cargo', 'telefono')


@admin.register(Productos)
class ProductosAdmin(admin.ModelAdmin):
    list_display = ('codigo_sku', 'nombre', 'categoria', 'precio_venta', 'stock_actual')
    search_fields = ('codigo_sku', 'nombre')


class DetalleVentaInline(admin.TabularInline):
    model = DetalleVenta
    extra = 1


@admin.register(Ventas)
class VentasAdmin(admin.ModelAdmin):
    list_display = ('id', 'fecha_venta', 'vendedor', 'cliente', 'metodo_pago', 'total')
    inlines = [DetalleVentaInline]