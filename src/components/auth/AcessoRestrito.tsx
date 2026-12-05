"use client";

import Link from "next/link";
import { LogOut, ShieldAlert, Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { DOMINIO_EMAIL } from "@/lib/validation";
import { Rodape } from "@/components/Rodape";

/**
 * Mostrada a quem entrou com e-mail fora do domínio institucional (contas antigas, por exemplo).
 * Quem tem esse acesso é só o administrador; as regras do banco bloqueiam o resto também.
 */
export function AcessoRestrito() {
  const { user, signOut } = useAuth();
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 py-10">
      <section className="glass-strong w-full space-y-4 p-6 text-center sm:p-8">
        <ShieldAlert className="mx-auto h-9 w-9 text-chem-orbital" />
        <h1 className="text-2xl font-extrabold tracking-tight">Acesso só com e-mail institucional</h1>
        <p className="text-muted">
          A conta <span className="font-mono text-ui-text">{user?.email}</span> não usa um e-mail da UERJ. O acesso agora é
          só com <b className="text-ui-text">@{DOMINIO_EMAIL.aluno}</b> (alunos) ou{" "}
          <b className="text-ui-text">@{DOMINIO_EMAIL.servidor}</b> (professores e técnicos).
        </p>
        <p className="text-sm text-muted">Saia e crie uma conta nova com o seu e-mail institucional.</p>
        <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:justify-center">
          <button onClick={() => signOut()} className="btn-primary">
            <LogOut className="h-4 w-4" /> Sair e usar outra conta
          </button>
          <Link href="/conta" className="btn-ghost">
            <Trash2 className="h-4 w-4" /> Meus dados e exclusão da conta
          </Link>
        </div>
      </section>
      <Rodape />
    </main>
  );
}
