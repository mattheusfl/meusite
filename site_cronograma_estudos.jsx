import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 text-gray-800">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-bold mb-2">Plano Completo de Estudos</h1>
          <p className="text-lg">Desenvolvimento de Sistemas + Automação + Integrações</p>
        </header>

        <section className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Cronograma de 6 Meses</h2>

          <h3 className="text-xl font-semibold mt-4">Mês 1 — Frontend</h3>
          <ul className="list-disc ml-6">
            <li>JavaScript, HTTP e APIs</li>
            <li>React básico</li>
            <li>API mock + CRM Frontend</li>
          </ul>

          <h3 className="text-xl font-semibold mt-4">Mês 2 — Backend</h3>
          <ul className="list-disc ml-6">
            <li>Node.js + Express</li>
            <li>CRUD + JWT</li>
            <li>Deploy da API</li>
          </ul>

          <h3 className="text-xl font-semibold mt-4">Mês 3 — Automações</h3>
          <ul className="list-disc ml-6">
            <li>UiPath básico</li>
            <li>Automação web</li>
            <li>Integração bancária simulada</li>
          </ul>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Plano Acelerado — 8 Semanas</h2>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Semana 1:</strong> Fundamentos</li>
            <li><strong>Semana 2:</strong> React</li>
            <li><strong>Semana 3:</strong> Backend</li>
            <li><strong>Semana 4:</strong> Autenticação</li>
            <li><strong>Semana 5:</strong> CRM</li>
            <li><strong>Semana 6:</strong> Robôs</li>
            <li><strong>Semana 7:</strong> Integração simulada</li>
            <li><strong>Semana 8:</strong> MVP final</li>
          </ul>
        </section>

        <footer className="text-center text-sm text-gray-600 mt-10">
          Criado por ChatGPT para Matheus Fonseca Lopes
        </footer>
      </div>
    </div>
  );
}
