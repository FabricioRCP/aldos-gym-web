// Atletas que compitieron por el gimnasio entre 1994 y 2015, según la lista oficial que publicó en Facebook
// el 18 de abril de 2015. `CAMPEONES` son los que más campeonatos ganaron defendiendo el escudo, del mismo anuncio.

export const ATLETAS = `Ángel Lonzoy, Ángel Veliz, Adriano Pesceteli, Armando Allende, Anyela Andrare, Aldo Lescano, Armando Lizarde,
Alexander Luza, Arturo Llabrés, Alfredo Marquina, Alfredo Ortega, Arturo Tello, Augusto Vásquez, Ángel Sánez, Billy Laura, Carlos Coloma,
Carlos Gálvez, Christian Hernández, Christian Mickle, César Mendieta, Carlos Robles, Claudio Valiente, Carlos Vargas, Claudia Zakrzewsky,
Diego Calderón, Daniel Espinoza, Daniel Leiva, David Lonzoy, Dward Torres, Denis Peltroche, Diana Chota, David Rosado, Duncan Vela,
Ernesto Barzotti, Erick Juárez, Eduardo Zapata, Elizabeth Melgar, Edgar Núñez, Enrique Zanutelli, Eric Varias, Edgar Ruestas, Elías Velasco,
Francisco Rodríguez, Gerson Benites, Gustavo Gómez, Gustavo Estremadoiro, Gonzalo Pérez, Gustavo Ramírez, George Thomson, Gino Arroyo,
Gustavo Villavicencio, Guillermo Cruz, Héctor Becerra, Hernán Alcas, Henry Castrillón, Henry Sarmiento, Hugo Valencia, Iván Maturana,
Isabel Vicetti, Javier Álvarez, Juan Bacilio, José Alza, Jeaneth Argandoña, Jesús Bernuy, Jhyampier Villanueva, José Luis Iraha, Juan Bartra,
Jacob Carrasco, José Cipriano, José Escobar, José Bastos, Jorge Bastos, Jorge Loli, Juan Carlos Malapi, Jésica Baldeón, Jhonatan Reyes,
Juan Rocha, Juan Soto, Juan Carlos Figari, Juan Carlos Gómez, Julio Valencia, Jesús Romero, Karina Macedo, Katherine Martínez, Katherine Díaz,
Karhleinz Hamer, Katherine Castro, Karen Briones, Laura Llanos, Lucy Bazán, Luis Fernando López, Lira Laura, Marino Arce, Martín de la Cruz,
Manuel Blanco, Marita Blanco, Mary Mendoza, Marcos Calla, Miguel Chanco, Misha Samamé, Mauricio Peters, Marco Danjanovic, Martín Díaz,
Martín Gonzales, Manuel Guerrero, Manuel Li, Michael Martínez, Miguel Mora, Michel Reaño, Manuel Risso, Milton Naula, Óscar Arrospide,
Orlando Bravo, Omar Gómez, Omar Ricaldi, Omar Saravia, Piero Aguilar, Patty Villegas, Patricia Haro, Pilar Artieda, Rafael Carrasco,
Rafael Castañeda, Roberto Guillén, Rodolfo Luzón, Renzo Pichiling, Rosa Elvira Cartagena, Roberto Calero, Sebastián Palao, Santiago Ruiz,
Stephanie Orué, Sebastián Barbadillo, Talía Díaz, Víctor Sayán, Yenko del Río`
  .split(',')
  .map((nombre) => nombre.trim());

export const CAMPEONES = new Set([
  'Ángel Veliz',
  'Christian Mickle',
  'Carlos Vargas',
  'Augusto Vásquez',
  'Armando Allende',
  'Denis Peltroche',
  'Iván Maturana',
  'Juan Rocha',
  'Omar Ricaldi',
  'Manuel Risso',
  'Víctor Sayán',
  'Orlando Bravo',
  'Óscar Arrospide',
  'Mauricio Peters',
  'Juan Carlos Figari',
]);
