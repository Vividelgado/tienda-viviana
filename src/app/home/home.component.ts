import { Component, OnInit } from '@angular/core';

interface Producto {
  nombre: string;
  precio: string;
  imagen: string;
  categoria: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  productos: Producto[] = [
    {
      nombre: 'Monstera Deliciosa',
      precio: '$45.000',
      imagen: 'assets/monstera.jpg',
      categoria: 'Plantas de interior'
    },
    {
      nombre: 'Pothos Dorado',
      precio: '$28.000',
      imagen: 'assets/pothos.jpg',
      categoria: 'Plantas colgantes'
    },
    {
      nombre: 'Sansevieria',
      precio: '$32.000',
      imagen: 'assets/sansevieria.jpg',
      categoria: 'Plantas de interior'
    },
    {
      nombre: 'Calathea Ornata',
      precio: '$38.000',
      imagen: 'assets/calathea.jpg',
      categoria: 'Plantas tropicales'
    },
    {
      nombre: 'Suculenta Echevería',
      precio: '$15.000',
      imagen: 'assets/suculenta.jpg',
      categoria: 'Suculentas'
    },
    {
      nombre: 'Helecho Boston',
      precio: '$25.000',
      imagen: 'assets/helecho.jpg',
      categoria: 'Plantas colgantes'
    },
    {
      nombre: 'Pesticida Orgánico Neem',
      precio: '$22.000',
      imagen: 'assets/pesticida1.jpg',
      categoria: 'Pesticidas'
    },
    {
      nombre: 'Insecticida Triple Acción',
      precio: '$18.500',
      imagen: 'assets/pesticida2.jpg',
      categoria: 'Pesticidas'
    },
    {
      nombre: 'Abono Orgánico Premium',
      precio: '$20.000',
      imagen: 'assets/abono.jpg',
      categoria: 'Abonos'
    }
  ];

  categorias: string[] = [];
  categoriaActiva = 'Todos';
  busqueda = '';
  productosFiltrados: Producto[] = [];

  constructor() { }

  ngOnInit(): void {
    const cats = new Set(this.productos.map(p => p.categoria));
    this.categorias = ['Todos', ...cats];
    this.filtrar();
  }

  filtrar(): void {
    this.productosFiltrados = this.productos.filter(p => {
      const coincideCategoria = this.categoriaActiva === 'Todos' || p.categoria === this.categoriaActiva;
      const coincideBusqueda = p.nombre.toLowerCase().includes(this.busqueda.toLowerCase());
      return coincideCategoria && coincideBusqueda;
    });
  }

  filtrarPorCategoria(cat: string): void {
    this.categoriaActiva = cat;
    this.filtrar();
  }

  buscar(): void {
    this.filtrar();
  }
}
