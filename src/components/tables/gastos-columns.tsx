import { ColumnDef } from "@tanstack/react-table"
import { Checkbox } from "../ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { Button } from "../ui/button"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"

export const gastosColumns: ColumnDef<Gasto>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: 'categoria',
        header: ({ column }) => {
            return (
                <div className="flex gap-2 text-white cursor-pointer"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Categoria
                    <ArrowUpDown />
                </div>
            )
        },
        cell: ({ row }) => <div>{row.getValue("categoria")}</div>,

    },
    {
        accessorKey: 'descricao',
        header: ({ column }) => {
            return (
                <div className="flex gap-2 text-white cursor-pointer"
                >
                    Descrição
                </div>
            )
        },
        cell: ({ row }) => (
            <div className="capitalize">{row.getValue("descricao")}</div>
        ),
    },
    {
        accessorKey: 'valor',
        header: () => <p className="text-white">Valor</p>,
        cell: ({ row }) =>
            `R$ ${Number(row.getValue("valor")).toFixed(2)}`
    },
    {
        id: "acoes",
        enableHiding: false,
        cell: ({ row }) => {
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menu</span>
                            <MoreHorizontal />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem
                            // onClick={() => navigator.clipboard.writeText(payment.id)}
                            >
                                Editar
                            </DropdownMenuItem>
                        </DropdownMenuGroup>
                        <DropdownMenuGroup>
                            <DropdownMenuItem>Apagar</DropdownMenuItem>
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]