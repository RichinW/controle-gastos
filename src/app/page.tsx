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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { GastosTable } from "@/components/tables/gastos-table";
import { ColumnFiltersState, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, SortingState, useReactTable, VisibilityState } from "@tanstack/react-table";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [isOpen, setIsOpen] = useState<number | null>(null)
  const [isOpenModal, setIsOpenModal] = useState<number | null>(null)
  const [gastosList, setGastosList] = useState<Gasto[]>([])
  const [selectedMes, setSelectedMes] = useState(0)
  const [nextId, setNextId] = useState(1)
  const [formData, setFormData] = useState<Gasto>({
    id: null,
    mes: 'Janeiro',
    valor: null,
    categoria: '',
    descricao: ''
  })
  const [formDataEdit, setFormDataEdit] = useState<Gasto>({
    id: null,
    mes: '',
    valor: null,
    categoria: '',
    descricao: ''
  })

  const meses = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro"
  ]

  const categorias = [
    "Aluguel",
    "Condomínio",
    "Energia",
    "Água",
    "Gás",
    "Internet",
    "Manutenção",
    "Mercado",
    "Combustível",
    "Plano de Saúde",
    "Academia",
    "Escola",
    "Cursos"
  ]

  const gastosMesList = gastosList.filter(
    g => g.mes === meses[selectedMes]
  )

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

function nextMounth() {
  if (selectedMes < 11)
    setSelectedMes(selectedMes + 1)
}

function previousMounth() {
  if (selectedMes > 0)
    setSelectedMes(selectedMes - 1)
}

useEffect(() => {
  localStorage.setItem('gastos', JSON.stringify(gastosList))
}, [gastosList])

const setValue = (e: React.ChangeEvent<HTMLInputElement>) => {
  const num = e.target.valueAsNumber;
  setFormData(prev => ({ ...prev, valor: isNaN(num) ? null : num }));
};

const setEditValue = (e: React.ChangeEvent<HTMLInputElement>) => {
  const num = e.target.valueAsNumber;
  setFormDataEdit(prev => ({ ...prev, valor: isNaN(num) ? null : num }));
};

const setCategoria = (value: string) => {
  if (value)
    setFormData(prev => ({ ...prev, categoria: value }))
}

const setEditCategoria = (value: string) => {
  if (value)
    setFormDataEdit(prev => ({ ...prev, categoria: value }))
}

const setMes = (value: string) => {
  if (value)
    setFormData(prev => ({ ...prev, mes: value }))
}

const setEditMes = (value: string) => {
  if (value)
    setFormDataEdit(prev => ({ ...prev, mes: value }))
}

function deleteGasto(id: number) {
  const listAtualizada = gastosList.filter((gasto: Gasto) => gasto.id !== id)
  setGastosList(listAtualizada)
  setIsOpen(null)
}

function clearInputs() {
  setFormData(prev => ({ ...prev, valor: null, descricao: '', categoria: '', mes: 'Janeiro' }))
  setFormDataEdit(prev => ({ ...prev, valor: null, descricao: '', categoria: '', mes: '' }))
}

function addList() {
  if (!formData.descricao?.trim() || !formData.valor || !formData.categoria || !formData.mes) {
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
    mes: formData.mes,
    valor: formData.valor,
    categoria: formData.categoria,
    descricao: formData.descricao.trim()
  }
  setGastosList([...gastosList, newGasto])
  clearInputs()
  setNextId(nextId + 1)
}

function editForm() {
  if (!formDataEdit.descricao?.trim() || !formDataEdit.valor || !formDataEdit.categoria || !formDataEdit.mes) {
    alert("Campos vazios. Preencha-os e tente novamente")
    return
  }

  if (Number.isNaN(formDataEdit.valor)) {
    alert("Valor inválido. Tente novamente")
    return
  }

  if (formDataEdit.valor < 1) {
    alert("Valor tem que ser maior que 0. Tente novamente")
    return
  }

  const editGasto: Gasto = {
    id: formDataEdit.id,
    mes: formDataEdit.mes,
    valor: formDataEdit.valor,
    categoria: formDataEdit.categoria,
    descricao: formDataEdit.descricao.trim()
  }
  setGastosList(prev =>
    prev.map(g => g.id === formDataEdit.id ? editGasto : g)
  )
  clearInputs()
  setIsOpenModal(null)
}

return (
  <div className="flex relative h-screen min-h-screen dark:text-white text-neutral-900 items-center gap-3 justify-center bg-zinc-50 font-sans dark:bg-black">
    <div className="flex flex-col h-2/4 p-6 bg-neutral-400 dark:bg-gray-900 justify-center gap-10">
      <p className="text-center text-2xl font-bold">Controle de Gastos</p>

      <div className="flex flex-col h-full justify-between">
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor="mes">Mês</Label>
          <Select onValueChange={setMes} value={formData.mes}>
            <SelectTrigger className="w-full dark:bg-gray-900 dark:hover:bg-gray-900">
              <SelectValue placeholder="Janeiro" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Meses</SelectLabel>
                {meses.map((mes, index) => (
                  <SelectItem key={index} value={mes}>{mes}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor="categoria">Categoria</Label>
          <Select onValueChange={setCategoria} value={formData.categoria}>
            <SelectTrigger className="w-full dark:bg-gray-900 dark:hover:bg-gray-900">
              <SelectValue placeholder="Aluguel" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Categorias</SelectLabel>
                {categorias.map((categoria, index) => (
                  <SelectItem key={index} value={categoria}>{categoria}</SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor="descricao">Descrição</Label>
          <Input className="dark:border-white  dark:bg-gray-900 border-neutral-900 focus-visible:ring-offset-0 focus-visible:ring-0" placeholder="Aluguel de Janeiro" type="text" id="descricao" value={formData.descricao} onChange={(e) => setFormData(prev => ({ ...prev, descricao: e.target.value }))} />
        </div>
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor="valor">Valor</Label>
          <Input className="dark:border-white  dark:bg-gray-900 border-neutral-900 focus-visible:ring-offset-0 focus-visible:ring-0" min={0} placeholder="0.5$" type="number" id="valor" value={formData.valor ?? ''} onChange={(e) => setValue(e)} />
        </div>
        <Button className="bg-blue-500 hover:bg-blue-600 p-2 rounded-md" type="submit" onClick={() => addList()} >Registrar</Button>
      </div>
    </div>
    <div className="flex flex-col p-6 h-2/4 w-1/3 bg-neutral-400 dark:bg-gray-900 gap-6">
      <div className="w-full flex justify-between items-center">
        <FontAwesomeIcon onClick={() => previousMounth()} icon={faChevronLeft} className="cursor-pointer" />
        <p>{meses[selectedMes]}</p>
        <FontAwesomeIcon onClick={() => nextMounth()} icon={faChevronRight} className="cursor-pointer" />
      </div>
      <GastosTable data={gastosMesList} />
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
    {isOpenModal !== null && (
      <div onClick={() => setIsOpenModal(null)} className="fixed flex justify-center items-center top-0 left-0 w-screen h-screen bg-black/70">
        <Card onClick={(e) => e.stopPropagation()} className="p-4 z-10 flex h-auto flex-col dark:bg-gray-900 text-white justify-between">
          <CardTitle className="text-center text-4xl font-bold">Editar</CardTitle>
          <CardContent><div className="flex flex-col h-full justify-between gap-4">
            <div className="flex flex-col items-start gap-2">
              <Label htmlFor="mes">Mês</Label>
              <Select onValueChange={setEditMes} value={formDataEdit.mes}>
                <SelectTrigger className="w-full dark:bg-gray-900 dark:hover:bg-gray-900">
                  <SelectValue placeholder="Janeiro" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Meses</SelectLabel>
                    {meses.map((mes, index) => (
                      <SelectItem key={index} value={mes}>{mes}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col items-start gap-2">
              <Label htmlFor="categoria">Categoria</Label>
              <Select onValueChange={setEditCategoria} value={formDataEdit.categoria}>
                <SelectTrigger className="w-full dark:bg-gray-900 dark:hover:bg-gray-900">
                  <SelectValue placeholder="Aluguel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Categorias</SelectLabel>
                    {categorias.map((categoria, index) => (
                      <SelectItem key={index} value={categoria}>{categoria}</SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col items-start gap-2">
              <Label htmlFor="descricao">Descrição</Label>
              <Input className="dark:border-white  dark:bg-gray-900 border-neutral-900 focus-visible:ring-offset-0 focus-visible:ring-0" placeholder="Aluguel de Janeiro" type="text" id="descricao" value={formDataEdit.descricao} onChange={(e) => setFormDataEdit(prev => ({ ...prev, descricao: e.target.value }))} />
            </div>
            <div className="flex flex-col items-start gap-2">
              <Label htmlFor="valor">Valor</Label>
              <Input className="dark:border-white  dark:bg-gray-900 border-neutral-900 focus-visible:ring-offset-0 focus-visible:ring-0" min={0} placeholder="0.5$" type="number" id="valor" value={formDataEdit.valor ?? ''} onChange={(e) => setEditValue(e)} />
            </div>
          </div></CardContent>
          <CardFooter>
            <div className="w-full flex justify-between items-center">
              <Button className="bg-neutral-600" onClick={() => setIsOpenModal(null)}>Cancelar</Button>
              <Button className="bg-blue-500" onClick={() => editForm()}>Editar</Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    )}
  </div>
);
}
