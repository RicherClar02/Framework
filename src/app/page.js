import Image from "next/image";

export default function Home() {
  const name = "Richer";
  var num = 1;

  function suma(a, b) {}

  const resta = () => {};

  suma(1, 2);
  resta();

  const nums = [1, 2, 3, 4, 5];
  const nombres = ['Brayan', 'Richer', 'Wilson', 'Santiago', 'Muchaho']
  const personas = [{"nombre": "Juan", "Apellido": "Mendez"}, {"nombre": "Julio", "Apellido": "Jaramillo"}, {"nombre": "Juan", "Apellido": "Sin miedo"}, {"nombre": "Frederick", "Apellido": "Loca"}];
  const animales = [{"nombre": "Rex", "Raza": "Pastor belga", "Categoria": 
  {"nombre": "perro", "Calificacion": "1"}},];

  // Ejercicio 1
  const productos = [
  { id: 1, nombre: "Camiseta", precio: 25, categoria: { id: 1, nombre: "Ropa" } },
  { id: 2, nombre: "Zapatos deportivos", precio: 60, categoria: { id: 2, nombre: "Calzado" }},
  { id: 3, nombre: "Gorra", precio: 15, categoria: { id: 1, nombre: "Ropa" } },
  { id: 4, nombre: "Pantalón", precio: 40, categoria: { id: 1, nombre: "Ropa" } },
  { id: 5, nombre: "Bolso", precio: 30, categoria: { id: 3, nombre: "Accesorios" } },];


  // Ejercicio 2
  const usuarios = [
  { id: 1, nombre: "Ana", direccion: { calle: "Calle 10", ciudad: "Bogotá", pais: "Colombia"} },
  { id: 2, nombre: "Luis", direccion: { calle: "Av. Reforma", ciudad: "Ciudad de México",pais: "México" } },
  { id: 3, nombre: "Marta", direccion: { calle: "Gran Vía", ciudad: "Madrid", pais: "España"} },
  { id: 4, nombre: "John", direccion: { calle: "Main St", ciudad: "New York", pais: "USA" }},
  { id: 5, nombre: "Pedro", direccion: { calle: "Rua Augusta", ciudad: "Lisboa", pais:"Portugal" } },];

  // Ejercicio 3
  const cursos = [
  { id: 1, nombre: "React", modulos: [{ nombre: "Componentes" }, { nombre: "Hooks" }] },
  { id: 2, nombre: "Next.js", modulos: [{ nombre: "SSR" }, { nombre: "Static Props" }] },
  { id: 3, nombre: "Node.js", modulos: [{ nombre: "Express" }, { nombre: "Middlewares" }]},
  { id: 4, nombre: "Django", modulos: [{ nombre: "Modelos" }, { nombre: "Templates" }] },
  { id: 5, nombre: "Flutter", modulos: [{ nombre: "Widgets" }, { nombre: "StateManagement" }] },];

  // ejercicio 4
  const pedidos = [
  { id: 1, cliente: "Ana", productos: [{ nombre: "Camiseta", cantidad: 2 }, { nombre:"Gorra", cantidad: 1 }] },
  { id: 2, cliente: "Luis", productos: [{ nombre: "Zapatos", cantidad: 1 }, { nombre:"Bolso", cantidad: 2 }] },
  { id: 3, cliente: "Marta", productos: [{ nombre: "Pantalón", cantidad: 3 }] },
  { id: 4, cliente: "John", productos: [{ nombre: "Sudadera", cantidad: 1 }, { nombre:"Gorra", cantidad: 2 }] },
  { id: 5, cliente: "Pedro", productos: [{ nombre: "Camiseta", cantidad: 5 }] },];


  // Ejercicio 5
  const blogs = [
  {
    id: 1,
    titulo: "Aprendiendo React",
    autor: { nombre: "Ana", pais: "Colombia" },
    categorias: ["JavaScript", "Frontend"],
    comentarios: [
      {
        usuario: "Luis",
        texto: "Muy útil",
        respuestas: [
          {
            usuario: "Marta",
            texto: "Totalmente de acuerdo",
            reacciones: [
              { tipo: "like", usuario: { nombre: "Pedro", rol: "Estudiante" } },
              { tipo: "love", usuario: { nombre: "John", rol: "Desarrollador" } }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 2,
    titulo: "Next.js SSR",
    autor: { nombre: "Luis", pais: "México" },
    categorias: ["JavaScript", "SSR"],
    comentarios: [
      {
        usuario: "Marta",
        texto: "Interesante",
        respuestas: [
          {
            usuario: "Ana",
            texto: "Lo probaré",
            reacciones: [
              { tipo: "like", usuario: { nombre: "Luis", rol: "Frontend Dev" } }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 3,
    titulo: "Node.js API",
    autor: { nombre: "John", pais: "USA" },
    categorias: ["Backend", "API"],
    comentarios: [
      {
        usuario: "Pedro",
        texto: "Me sirvió mucho",
        respuestas: [
          {
            usuario: "Luis",
            texto: "Gracias por compartir",
            reacciones: [
              { tipo: "clap", usuario: { nombre: "Ana", rol: "Fullstack Dev" } }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 4,
    titulo: "Django ORM",
    autor: { nombre: "Marta", pais: "España" },
    categorias: ["Backend", "Python"],
    comentarios: [
      {
        usuario: "Ana",
        texto: "Claro y conciso",
        respuestas: [
          {
            usuario: "John",
            texto: "Lo usaré en mi proyecto",
            reacciones: [
              { tipo: "like", usuario: { nombre: "Luis", rol: "Backend Dev" } }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 5,
    titulo: "Flutter Widgets",
    autor: { nombre: "Pedro", pais: "Portugal" },
    categorias: ["Mobile", "UI"],
    comentarios: [
      {
        usuario: "Luis",
        texto: "Genial explicación",
        respuestas: [
          {
            usuario: "Marta",
            texto: "Muy claro todo",
            reacciones: [
              { tipo: "love", usuario: { nombre: "Ana", rol: "UI Designer" } }
            ]
          }
        ]
      }
    ]
  }
];




  return (
    <div>
      <p className="text-purple-400">Hola</p>
      <h1>Hello</h1>

      <img src="https://thumbs.dreamstime.com/b/digital-artwork-abstract-hacker-silhouette-hood-against-binary-code-screen-background-data-security-co-illustration-366697710.jpg"></img>

      {num}

      <p>{1 + 2}</p>

      <h2>{name}</h2>
      
    
      {nums.map((v, i) => (
        <h1>{v}</h1>
      ))}


      
      {nombres.map((v,i) => (
        <h1>{v}</h1>
      ))}

      {personas.map((v,i)=>
      <h1>{v.nombre} {v.Apellido}</h1>
      )}


      {animales.map((animal,index)=>
      <h1>{animal.nombre} - {animal.Categoria.nombre} </h1>
      )}


      <p className="text-blue-700">Taller 1</p>
      {productos.map((p,index)=>
      <h1 key={index}>{p.id} - {p.nombre} - ${p.precio} - {p.categoria.nombre}</h1>
      )}


      <p className="text-blue-700">Taller 2</p>
      {usuarios.map((p,index)=>
      <h1 key={index}>{p.id} - {p.nombre} - {p.direccion.calle} - {p.direccion.ciudad} - {p.direccion.pais}</h1>
      )}

      <p className="text-blue-700">Taller 3</p>
      {cursos.map((p, index) => (
      <div key={index}>
      <h1>{p.id} - {p.nombre}</h1>

      {p.modulos.map((mo, i) => (
      <h2 key={i}> - {mo.nombre}</h2>
      ))}
      </div>
      ))}


      <p className="text-blue-700">Taller 4</p>
      {pedidos.map((p, index) => (
      <div key={index}>
      <h1>{p.id} - {p.cliente}</h1>

      {p.productos.map((mo, i) => (
      <h2 key={i}> Compra = {mo.nombre} - {mo.cantidad}</h2>
      ))}
      </div>
      ))}


      <p className="text-blue-700">Taller 5</p>
      {blogs.map((blog, i) => (
      <div key={i} style={{ marginBottom: "20px" }}>
      <h1>Título del blog: {blog.titulo}</h1>

      <p>Autor: {blog.autor.nombre} ({blog.autor.pais})</p>

      <h3>Categorías:</h3>
      <ul>
      {blog.categorias.map((cat, j) => (
        <li key={j}>{cat}</li>
      ))}
     </ul>

     <h3>Comentarios:</h3>
    {blog.comentarios.map((coment, k) => (
      <div key={k} style={{ marginLeft: "20px" }}>
        <p>💬 {coment.usuario}: {coment.texto}</p>

        {coment.respuestas.map((resp, r) => (
          <div key={r} style={{ marginLeft: "20px" }}>
            <p>↳ {resp.usuario}: {resp.texto}</p>

            {resp.reacciones.map((react, x) => (
              <p key={x} style={{ marginLeft: "20px" }}>
                ❤️ {react.tipo} por {react.usuario.nombre} ({react.usuario.rol})
              </p>
            ))}
          </div>
        ))}
      </div>
      ))}
      </div>
      ))}






      


      



    </div>
  );
}