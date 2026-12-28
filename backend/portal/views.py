from django.db import models
from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import (
    Project, WorkOrder, QualityIssue,
    Supplier, InventoryItem, ServiceRequest, Document
)

from .serializers import (
    ProjectSerializer, WorkOrderSerializer,
    QualityIssueSerializer, SupplierSerializer,
    InventoryItemSerializer, ServiceRequestSerializer,
    DocumentSerializer
)


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all().order_by('-id')
    serializer_class = ProjectSerializer


class WorkOrderViewSet(viewsets.ModelViewSet):
    queryset = WorkOrder.objects.all().order_by('-id')
    serializer_class = WorkOrderSerializer


class QualityIssueViewSet(viewsets.ModelViewSet):
    queryset = QualityIssue.objects.all().order_by('-id')
    serializer_class = QualityIssueSerializer


class SupplierViewSet(viewsets.ModelViewSet):
    queryset = Supplier.objects.all().order_by('-id')
    serializer_class = SupplierSerializer


class InventoryItemViewSet(viewsets.ModelViewSet):
    queryset = InventoryItem.objects.all().order_by('-id')
    serializer_class = InventoryItemSerializer


class ServiceRequestViewSet(viewsets.ModelViewSet):
    queryset = ServiceRequest.objects.all().order_by('-id')
    serializer_class = ServiceRequestSerializer


class DocumentViewSet(viewsets.ModelViewSet):
    queryset = Document.objects.all().order_by('-id')
    serializer_class = DocumentSerializer


@api_view(['GET'])
def dashboard_summary(request):
    return Response({
        'total_projects': Project.objects.count(),
        'active_work_orders': WorkOrder.objects.filter(
            status='In Progress'
        ).count(),
        'open_quality_issues': QualityIssue.objects.filter(
            status='Open'
        ).count(),
        'total_suppliers': Supplier.objects.count(),
        'inventory_items': InventoryItem.objects.count(),
        'open_service_requests': ServiceRequest.objects.filter(
            status='Open'
        ).count(),
        'low_stock_items': InventoryItem.objects.filter(
            quantity__lte=models.F('minimum_stock')
        ).count()
    })
