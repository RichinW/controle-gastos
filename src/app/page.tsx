'use client'

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/card";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [isOpen, setIsOpen] = useState<number | null>(null)
  const [gastosList, setGastosList] = useState<Gasto[]>([])
  const [nextId, setNextId] = useState(1)
  const [formData, setFormData] = useState<Gasto>({
    id: null,
    valor: null,
    descricao: ''
  })

  useEffect(() => {
    const raw = localStorage.getItem('gastos');
    if (raw) {
      const parsed: Gasto[] = JSON.parse(raw)
      setGastosList(parsed)
      const maiorId = parsed.length === 0 ? 0 : Math.max(...parsed.map(p => Number(p.id)))
      setNextId(maiorId + 1)
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    localStorage.setItem('gastos', JSON.stringify(gastosList))
  }, [gastosList])

  const setValue = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = e.target.valueAsNumber;
    setFormData(prev => ({ ...prev, valor: isNaN(num) ? null : num }));
  };

  function deleteGasto(id: number) {
    const listAtualizada = gastosList.filter((gasto: Gasto) => gasto.id !== id)
    setGastosList(listAtualizada)
    setIsOpen(null)
  }

  function clearInputs() {
    setFormData(prev => ({ ...prev, valor: 0, descricao: '' }))
  }

  function addList() {
    if (!formData.descricao?.trim() || !formData.valor) {
      alert("Campos vazios. Preencha-os e tente novamente")
      return
    }

    if (Number.isNaN(formData.valor)) {
      alert("Valor inválido. Tente novamente")
      return
    }

    if (formData.valor < 1) {
      alert("Valor tem que ser maior que 0. Tente novamente")
      return
    }

    const newGasto: Gasto = {
      id: nextId,
      valor: formData.valor,
      descricao: formData.descricao.trim()
    }
    setGastosList([...gastosList, newGasto])
    clearInputs()
    setNextId(nextId + 1)
  }

  return (
    <div className="flex relative min-h-screen dark:text-white text-neutral-900 items-center gap-3 justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex flex-col h-96 p-6 bg-neutral-400 dark:bg-gray-900 justify-center gap-10">
        <p className="text-center text-2xl font-bold">Controle de Gastos</p>

        <div className="flex flex-col h-full justify-between">
          <div className="flex flex-col items-start gap-2">
            <label htmlFor="descricao">Descrição</label>
            <input className="border-b-2 dark:border-white border-neutral-900 outline-none" placeholder="Aluguel" type="text" id="descricao" value={formData.descricao} onChange={(e) => setFormData(prev => ({ ...prev, descricao: e.target.value }))} />
          </div>
          <div className="flex flex-col items-start gap-2">
            <label htmlFor="valor">Valor</label>
            <input className="border-b-2 dark:border-white border-neutral-900 outline-none" min={0} placeholder="0.5$" type="number" id="valor" value={formData.valor ?? ''} onChange={(e) => setValue(e)} />
          </div>
          <input className="bg-blue-500 p-2 rounded-md" type="submit" value="Registrar" onClick={() => addList()} />
        </div>
      </div>
      <div className="flex flex-col p-6 h-96 w-1/3 bg-neutral-400 gap-6">
        <Table>
          <TableCaption className="text-neutral-900">Lista com os gastos mensais.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Descrição</TableHead>
              <TableHead>Valor</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ?
              <TableRow>
                <TableCell className="text-center" colSpan={4}>Carregando itens...</TableCell>
              </TableRow>
              : gastosList.length > 0 ? gastosList.map((gasto) => (
                <TableRow key={gasto.id}>
                  <TableCell className="font-medium">{gasto.id}</TableCell>
                  <TableCell>{gasto.descricao}</TableCell>
                  <TableCell>R${Number(gasto.valor).toFixed(2)}</TableCell>
                  <TableCell>
                    <Button onClick={() => setIsOpen(gasto.id)}>X</Button>
                  </TableCell>
                </TableRow>
              )) :
                <TableRow>
                  <TableCell className="text-center" colSpan={4}>Nenhum item registrado.</TableCell>
                </TableRow>
            }
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={2}>Total</TableCell>
              <TableCell>R${gastosList.reduce((acc, gasto) => acc + Number(gasto.valor), 0).toFixed(2)}</TableCell>
              <TableCell></TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
      {isOpen !== null && (
        <div onClick={() => setIsOpen(null)} className="fixed flex justify-center items-center top-0 left-0 w-screen h-screen bg-black/70">
          <Card onClick={(e) => e.stopPropagation()} className="p-4 z-10 flex h-48 flex-col justify-between">
            <CardTitle className="text-center text-4xl font-bold">Aviso!</CardTitle>
            <CardContent>Tem certeza que deseja deletar?</CardContent>
            <CardFooter>
              <div className="w-full flex justify-between items-center">
                <Button className="bg-neutral-600" onClick={() => setIsOpen(null)}>Cancelar</Button>
                <Button className="bg-blue-500" onClick={() => deleteGasto(Number(isOpen))}>Deletar</Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}
