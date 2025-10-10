import React, { useState, useEffect } from 'react';
import { Trophy, Heart, Star, RefreshCw } from 'lucide-react';

function App() {
  const [puntos, setPuntos] = useState(0);
  const [vidas, setVidas] = useState(4);
  const [nivel, setNivel] = useState(1);
  const [situacionActual, setSituacionActual] = useState(null);
  const [mostrarFeedback, setMostrarFeedback] = useState(null);
  const [juegoTerminado, setJuegoTerminado] = useState(false);
  const [animacion, setAnimacion] = useState('');

  const situaciones = [
    {
      texto: "🏫 Tu maestro te pide dinero para ponerte buenas calificaciones. ¿Qué haces?",
      opciones: [
        { texto: "No darle dinero y contarle a tus papás", esCorrecta: true, emoji: "🦸" },
        { texto: "Darle dinero para sacar 10", esCorrecta: false, emoji: "😰" }
      ],
      explicacionCorrecta: "¡Excelente! Eso se llama soborno y es corrupción. Los maestros honestos no piden dinero. ¡Hiciste lo correcto!",
      explicacionIncorrecta: "¡Está mal! Pagar por calificaciones es corrupción. Las buenas notas se ganan estudiando, no con dinero."
    },
    {
      texto: "🚗 Un policía le pide dinero a tu papá para no ponerle una multa. ¿Qué debe hacer tu papá?",
      opciones: [
        { texto: "No darle dinero y reportarlo", esCorrecta: true, emoji: "📢" },
        { texto: "Darle dinero para evitar problemas", esCorrecta: false, emoji: "💸" }
      ],
      explicacionCorrecta: "¡Muy bien! Eso se llama 'mordida' y es corrupción. Los policías honestos no piden dinero.",
      explicacionIncorrecta: "¡Incorrecto! Dar dinero a un policía para evitar una multa es corrupción. Eso hace que las cosas funcionen mal."
    },
    {
      texto: "🏥 En el hospital, alguien te dice que si das dinero extra, te atienden más rápido. ¿Qué haces?",
      opciones: [
        { texto: "No dar dinero y esperar tu turno", esCorrecta: true, emoji: "⏰" },
        { texto: "Dar dinero para que te atiendan primero", esCorrecta: false, emoji: "💰" }
      ],
      explicacionCorrecta: "¡Perfecto! Todos merecen ser atendidos por igual. Pagar para saltarse turnos es injusto y corrupción.",
      explicacionIncorrecta: "¡Está mal! Pagar para ser atendido primero es corrupción. Otras personas también necesitan atención."
    },
    {
      texto: "🎯 Encuentras dinero en la calle. ¿Qué haces?",
      opciones: [
        { texto: "Llevarlo a la policía o buscar al dueño", esCorrecta: true, emoji: "✨" },
        { texto: "Quedártelo porque nadie te vio", esCorrecta: false, emoji: "🤐" }
      ],
      explicacionCorrecta: "¡Eres muy honesto! Aunque nadie te vea, hacer lo correcto es lo que importa. ¡Así se construye un país sin corrupción!",
      explicacionIncorrecta: "¡Incorrecto! Quedarse con lo que no es tuyo, aunque nadie te vea, no está bien. La honestidad es lo más importante."
    },
    {
      texto: "🏛️ Un funcionario del gobierno usa dinero público para comprarse cosas para él. ¿Está bien?",
      opciones: [
        { texto: "No está bien, eso es robar", esCorrecta: true, emoji: "⚖️" },
        { texto: "Está bien, él es importante", esCorrecta: false, emoji: "👎" }
      ],
      explicacionCorrecta: "¡Correcto! Eso es corrupción. El dinero público es de todos y debe usarse para ayudar a la gente.",
      explicacionIncorrecta: "¡Está mal! Nadie puede usar el dinero público para sí mismo. Eso es robo y corrupción, no importa quién sea."
    },
    {
      texto: "🎮 Tu amigo copió en el examen y sacó 10. Te pide que no digas nada. ¿Qué haces?",
      opciones: [
        { texto: "Hablar con él sobre ser honesto", esCorrecta: true, emoji: "🤝" },
        { texto: "No decir nada para no perder su amistad", esCorrecta: false, emoji: "🙊" }
      ],
      explicacionCorrecta: "¡Muy bien! Un buen amigo ayuda a hacer lo correcto. Copiar es como una pequeña corrupción en la escuela.",
      explicacionIncorrecta: "¡Incorrecto! Callar ante las trampas hace que sigan pasando. Los buenos amigos se ayudan a ser honestos."
    },
    {
      texto: "🏪 El cajero de la tienda te da cambio de más por error. ¿Qué haces?",
      opciones: [
        { texto: "Devolverlo y decir que se equivocó", esCorrecta: true, emoji: "😊" },
        { texto: "Quedártelo porque fue su error", esCorrecta: false, emoji: "🤫" }
      ],
      explicacionCorrecta: "¡Excelente! Ser honesto aunque nadie se dé cuenta es de personas íntegras. ¡Así se combate la corrupción desde pequeño!",
      explicacionIncorrecta: "¡Está mal! Quedarte con dinero que no es tuyo, aunque sea por error, es deshonesto. La honestidad es lo que importa."
    },
    {
      texto: "👔 Tu papá tiene que hacer un trámite. Alguien le ofrece 'acelerar' el proceso si paga extra. ¿Qué debe hacer?",
      opciones: [
        { texto: "No pagar extra y esperar el proceso normal", esCorrecta: true, emoji: "⏳" },
        { texto: "Pagar para que sea más rápido", esCorrecta: false, emoji: "💵" }
      ],
      explicacionCorrecta: "¡Muy bien! Pagar para acelerar trámites es corrupción. Los trámites deben ser iguales para todos.",
      explicacionIncorrecta: "¡Incorrecto! Pagar extra por trámites normales alimenta la corrupción. Todos deben tener el mismo servicio."
    },
    {
      texto: "🎒 Un compañero te ofrece vender las respuestas del examen. ¿Qué haces?",
      opciones: [
        { texto: "No comprarlas y estudiar por tu cuenta", esCorrecta: true, emoji: "📚" },
        { texto: "Comprarlas para sacar buena nota", esCorrecta: false, emoji: "💸" }
      ],
      explicacionCorrecta: "¡Perfecto! Comprar respuestas es trampa y corrupción. El verdadero aprendizaje viene del estudio y esfuerzo.",
      explicacionIncorrecta: "¡Está mal! Comprar respuestas es corrupción desde pequeños. Estudiar es la única forma honesta de aprender."
    },
    {
      texto: "🚌 Tu mamá ve que el chofer del autobús no dio boleto. ¿Qué debe hacer?",
      opciones: [
        { texto: "Pedir su boleto aunque él no quiera darlo", esCorrecta: true, emoji: "🎫" },
        { texto: "Quedarse callada para no hacer problema", esCorrecta: false, emoji: "😶" }
      ],
      explicacionCorrecta: "¡Excelente! Cuando no dan boleto, se quedan con el dinero. Exigir el boleto ayuda a combatir la corrupción.",
      explicacionIncorrecta: "¡Incorrecto! Quedarse callado permite que se roben el dinero. Pedir boleto es tu derecho y combate la corrupción."
    },
    {
      texto: "🏗️ Ves que una construcción del gobierno usa materiales baratos y malos. ¿Qué piensas?",
      opciones: [
        { texto: "Eso está mal, se están robando el dinero", esCorrecta: true, emoji: "🚨" },
        { texto: "No importa, así ahorran dinero", esCorrecta: false, emoji: "🤷" }
      ],
      explicacionCorrecta: "¡Correcto! Usar materiales baratos en obras públicas es corrupción. Se roban el dinero y ponen en riesgo a la gente.",
      explicacionIncorrecta: "¡Está mal! Cuando usan materiales malos, se roban el dinero. Eso es peligroso y es corrupción."
    },
    {
      texto: "🎭 Un alcalde regala despensas solo a quien vote por él. ¿Está bien?",
      opciones: [
        { texto: "No está bien, eso se llama 'comprar votos'", esCorrecta: true, emoji: "🗳️" },
        { texto: "Está bien recibir cosas gratis", esCorrecta: false, emoji: "🎁" }
      ],
      explicacionCorrecta: "¡Muy bien! Dar cosas a cambio de votos es corrupción. Los políticos honestos no compran votos.",
      explicacionIncorrecta: "¡Incorrecto! Recibir cosas a cambio de tu voto es corrupción. Los votos no se venden, se dan libremente."
    },
    {
      texto: "📱 Tu hermano dice que su jefe le pide mentir en los reportes. ¿Qué debe hacer?",
      opciones: [
        { texto: "Decir la verdad y no mentir en los reportes", esCorrecta: true, emoji: "💪" },
        { texto: "Mentir para no perder su trabajo", esCorrecta: false, emoji: "😰" }
      ],
      explicacionCorrecta: "¡Excelente! Mentir en el trabajo es corrupción. Aunque sea difícil, decir la verdad siempre es lo correcto.",
      explicacionIncorrecta: "¡Está mal! Mentir en reportes es corrupción. Aunque tengas miedo, ser honesto es lo más importante."
    },
    {
      texto: "🏫 Tu escuela recibió dinero para mejoras pero no hacen nada. ¿Qué pasa?",
      opciones: [
        { texto: "Alguien se está robando el dinero", esCorrecta: true, emoji: "🚨" },
        { texto: "Quizá lo van a usar después", esCorrecta: false, emoji: "🤔" }
      ],
      explicacionCorrecta: "¡Correcto! Cuando hay dinero para algo y no se usa, probablemente hay corrupción. Hay que reportarlo.",
      explicacionIncorrecta: "¡Incorrecto! Si hay dinero destinado y no se usa, es muy probable que alguien se lo esté robando. Eso es corrupción."
    },
    {
      texto: "💼 Un doctor te dice que necesitas medicina cara, pero otro doctor dice que no. ¿Qué puede estar pasando?",
      opciones: [
        { texto: "El primer doctor puede estar ganando dinero vendiendo esa medicina", esCorrecta: true, emoji: "🩺" },
        { texto: "El primer doctor sabe más", esCorrecta: false, emoji: "💊" }
      ],
      explicacionCorrecta: "¡Muy bien! Algunos doctores deshonestos recetan medicinas caras porque ganan dinero. Siempre pide una segunda opinión.",
      explicacionIncorrecta: "¡Cuidado! A veces los doctores deshonestos recetan cosas innecesarias para ganar dinero. Eso es corrupción en la salud."
    }
  ];

  useEffect(() => {
    if (!situacionActual && !juegoTerminado) {
      elegirNuevaSituacion();
    }
  }, [situacionActual, juegoTerminado]);

  const elegirNuevaSituacion = () => {
    const nuevaSituacion = situaciones[Math.floor(Math.random() * situaciones.length)];
    setSituacionActual(nuevaSituacion);
    setMostrarFeedback(null);
  };

  const manejarRespuesta = (opcion) => {
    if (mostrarFeedback) return;

    if (opcion.esCorrecta) {
      setPuntos(puntos + 10);
      setMostrarFeedback({ tipo: 'correcto', mensaje: situacionActual.explicacionCorrecta });
      setAnimacion('correcto');
      setTimeout(() => setAnimacion(''), 500);
      
      if (puntos + 10 >= nivel * 30) {
        setNivel(nivel + 1);
      }
    } else {
      setVidas(vidas - 1);
      setMostrarFeedback({ tipo: 'incorrecto', mensaje: situacionActual.explicacionIncorrecta });
      setAnimacion('incorrecto');
      setTimeout(() => setAnimacion(''), 500);
      
      if (vidas - 1 <= 0) {
        setJuegoTerminado(true);
      }
    }

    setTimeout(() => {
      if (vidas - 1 > 0 || opcion.esCorrecta) {
        elegirNuevaSituacion();
      }
    }, 10000);
  };

  const reiniciarJuego = () => {
    setPuntos(0);
    setVidas(4);
    setNivel(1);
    setSituacionActual(null);
    setMostrarFeedback(null);
    setJuegoTerminado(false);
  };

  if (juegoTerminado) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-400 to-blue-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-2xl w-full text-center shadow-2xl">
          <h1 className="text-4xl font-bold text-red-600 mb-4">¡Juego Terminado!</h1>
          <Trophy className="w-32 h-32 mx-auto text-yellow-500 mb-4" />
          <p className="text-3xl font-bold text-gray-800 mb-4">
            Puntuación Final: {puntos} puntos
          </p>
          <p className="text-xl text-gray-600 mb-2">Nivel alcanzado: {nivel}</p>
          <p className="text-lg text-gray-700 mb-6">
            {puntos >= 100 ? "¡Eres un campeón contra la corrupción! 🏆" :
             puntos >= 60 ? "¡Buen trabajo! Sigue aprendiendo sobre honestidad 💪" :
             "¡Sigue practicando para combatir la corrupción! 📚"}
          </p>
          <button
            onClick={reiniciarJuego}
            className="bg-blue-600 text-white px-8 py-4 rounded-full text-2xl font-bold hover:bg-blue-700 transition-all transform hover:scale-105 flex items-center gap-2 mx-auto"
          >
            <RefreshCw className="w-6 h-6" />
            Jugar de Nuevo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-green-400 to-yellow-300 p-4">
      <div className="max-w-4xl mx-auto mb-6">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-4 drop-shadow-lg">
          🦸 ¡Héroes Contra la Corrupción! 💪
        </h1>
        
        <div className="bg-white rounded-3xl p-4 shadow-xl flex justify-around items-center">
          <div className="text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-1" />
            <p className="text-2xl font-bold text-blue-600">{puntos}</p>
            <p className="text-sm text-gray-600">Puntos</p>
          </div>
          
          <div className="text-center">
            <Trophy className="w-8 h-8 text-purple-600 mx-auto mb-1" />
            <p className="text-2xl font-bold text-purple-600">Nivel {nivel}</p>
            <p className="text-sm text-gray-600">Progreso</p>
          </div>
          
          <div className="text-center">
            <div className="flex gap-1 justify-center mb-1">
              {[...Array(4)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-6 h-6 ${i < vidas ? 'text-red-500 fill-red-500' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">Vidas</p>
          </div>
        </div>
      </div>

      {situacionActual && (
        <div className="max-w-3xl mx-auto">
          <div className={`bg-white rounded-3xl p-8 shadow-2xl transition-all duration-300 ${
            animacion === 'correcto' ? 'scale-105 bg-green-100' : 
            animacion === 'incorrecto' ? 'scale-95 bg-red-100' : ''
          }`}>
            
            <div className="mb-8">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl p-6 text-center">
                <p className="text-2xl md:text-3xl font-bold leading-relaxed">
                  {situacionActual.texto}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {situacionActual.opciones.map((opcion, index) => (
                <button
                  key={index}
                  onClick={() => manejarRespuesta(opcion)}
                  disabled={mostrarFeedback !== null}
                  className={`w-full p-6 rounded-2xl text-xl md:text-2xl font-bold transition-all transform hover:scale-105 ${
                    mostrarFeedback?.tipo === 'correcto' && opcion.esCorrecta
                      ? 'bg-green-500 text-white'
                      : mostrarFeedback?.tipo === 'incorrecto' && !opcion.esCorrecta
                      ? 'bg-red-500 text-white'
                      : 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white hover:from-yellow-500 hover:to-orange-500'
                  } ${mostrarFeedback ? 'cursor-not-allowed' : 'cursor-pointer'} shadow-lg`}
                >
                  <span className="text-4xl mr-3">{opcion.emoji}</span>
                  {opcion.texto}
                </button>
              ))}
            </div>

            {mostrarFeedback && (
              <div className={`mt-6 p-6 rounded-2xl text-center animate-bounce ${
                mostrarFeedback.tipo === 'correcto' ? 'bg-green-100 border-4 border-green-500' : 'bg-red-100 border-4 border-red-500'
              }`}>
                <p className={`text-2xl font-bold mb-2 ${
                  mostrarFeedback.tipo === 'correcto' ? 'text-green-700' : 'text-red-700'
                }`}>
                  {mostrarFeedback.tipo === 'correcto' ? '¡CORRECTO! 🎉' : '¡INCORRECTO! 💔'}
                </p>
                <p className="text-xl text-gray-700">{mostrarFeedback.mensaje}</p>
              </div>
            )}
          </div>

          <div className="mt-6 text-center">
            <p className="text-2xl font-bold text-white drop-shadow-lg">
              💪 ¡Ser honesto y rechazar la corrupción nos hace mejores! ⭐
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;