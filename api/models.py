from django.db import models
from django.contrib.auth.models import User


# 1. Usuarios_empresa
class Usuarios_empresa(models.Model):
    TIPO_RAZON_CHOICES = [
        ('persona', 'Persona Natural'),
        ('empresa', 'Persona Jurídica / Empresa'),
    ]
    TIPO_DOC_CHOICES = [
        ('NIT', 'NIT'),
        ('CC', 'Cédula de Ciudadanía'),
        ('CE', 'Cédula de Extranjería'),
    ]
    TIPO_COMERCIO_CHOICES = [
        ('Supermercado', 'Supermercado / Minimercado'),
        ('Ferreteria', 'Ferretería / Construcción'),
        ('Farmacia', 'Farmacia / Droguería'),
        ('Ropa', 'Tienda de Ropa / Calzado'),
        ('Tecnologia', 'Tecnología / Electrónica'),
        ('Restaurante', 'Restaurante / Cafetería'),
        ('Otro', 'Otro'),
    ]

    razon_social = models.CharField(max_length=200)
    tipo_razon_social = models.CharField(max_length=10, choices=TIPO_RAZON_CHOICES, default='empresa')
    tipo_comercio = models.CharField(max_length=50, choices=TIPO_COMERCIO_CHOICES, default='Otro')
    tipo_identificacion = models.CharField(max_length=5, choices=TIPO_DOC_CHOICES, default='NIT')
    identificacion = models.CharField(max_length=20, unique=True)
    digito_verificacion = models.CharField(max_length=1, blank=True, null=True)
    correo = models.EmailField()
    direccion = models.CharField(max_length=255, blank=True, null=True)
    contacto = models.CharField(max_length=20, blank=True, null=True)

    class Meta:
        verbose_name = 'Usuarios_empresa'
        verbose_name_plural = 'Usuarios_empresa'

    def __str__(self):
        return self.razon_social


# 2. Usuarios_terceros
class Usuarios_terceros(models.Model):
    TIPO_TERCERO_CHOICES = [
        ('cliente', 'Cliente'),
        ('proveedor', 'Proveedor'),
        ('ambos', 'Cliente y Proveedor'),
    ]
    TIPO_DOC_CHOICES = [
        ('CC', 'Cédula de Ciudadanía'),
        ('NIT', 'NIT'),
        ('CE', 'Cédula de Extranjería'),
        ('PAS', 'Pasaporte'),
    ]

    tipo_tercero = models.CharField(max_length=15, choices=TIPO_TERCERO_CHOICES, default='cliente')
    tipo_documento = models.CharField(max_length=5, choices=TIPO_DOC_CHOICES, default='CC')
    numero_documento = models.CharField(max_length=20, unique=True)
    nombre_razon_social = models.CharField(max_length=200)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    correo = models.EmailField(blank=True, null=True)
    direccion = models.CharField(max_length=255, blank=True, null=True)

    class Meta:
        verbose_name = 'Usuarios_terceros'
        verbose_name_plural = 'Usuarios_terceros'

    def __str__(self):
        return f"{self.nombre_razon_social} ({self.get_tipo_tercero_display()})"


# 3. Usuarios_empleados
class Usuarios_empleados(models.Model):
    usuario = models.OneToOneField(User, on_delete=models.CASCADE, related_name='perfil')
    cedula = models.CharField(max_length=20, unique=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    cargo = models.CharField(max_length=100)

    class Meta:
        verbose_name = 'Usuarios_empleados'
        verbose_name_plural = 'Usuarios_empleados'

    def __str__(self):
        return f"{self.usuario.username} - {self.cargo}"


# 4. Productos
class Productos(models.Model):
    codigo_sku = models.CharField(max_length=50, unique=True)
    nombre = models.CharField(max_length=200)
    categoria = models.CharField(max_length=100, default='General')
    descripcion = models.TextField(blank=True, null=True)
    precio_venta = models.DecimalField(max_digits=12, decimal_places=2)
    stock_actual = models.PositiveIntegerField(default=0)
    stock_minimo = models.PositiveIntegerField(default=5)
    imagen = models.URLField(blank=True, null=True)
    proveedor = models.ForeignKey(
        Usuarios_terceros,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        limit_choices_to={'tipo_tercero__in': ['proveedor', 'ambos']}
    )

    class Meta:
        verbose_name = 'Productos'
        verbose_name_plural = 'Productos'

    def __str__(self):
        return f"{self.codigo_sku} - {self.nombre}"


# 5. Ventas y DetalleVenta
class Ventas(models.Model):
    METODO_PAGO_CHOICES = [
        ('EFECTIVO', 'Efectivo'),
        ('TARJETA', 'Tarjeta'),
        ('TRANSFERENCIA', 'Transferencia / Nequi / PSE'),
    ]

    vendedor = models.ForeignKey(User, on_delete=models.PROTECT)
    cliente = models.ForeignKey(
        Usuarios_terceros,
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        limit_choices_to={'tipo_tercero__in': ['cliente', 'ambos']}
    )
    fecha_venta = models.DateTimeField(auto_now_add=True)
    metodo_pago = models.CharField(max_length=20, choices=METODO_PAGO_CHOICES, default='EFECTIVO')
    total = models.DecimalField(max_digits=12, decimal_places=2, default=0.00)

    class Meta:
        verbose_name = 'Ventas'
        verbose_name_plural = 'Ventas'

    def __str__(self):
        return f"Venta #{self.id} - ${self.total}"


class DetalleVenta(models.Model):
    venta = models.ForeignKey(Ventas, on_delete=models.CASCADE, related_name='detalles')
    producto = models.ForeignKey(Productos, on_delete=models.PROTECT)
    cantidad = models.PositiveIntegerField(default=1)
    precio_unitario = models.DecimalField(max_digits=12, decimal_places=2)
    subtotal = models.DecimalField(max_digits=12, decimal_places=2)

    def __str__(self):
        return f"{self.producto.nombre} x {self.cantidad}"