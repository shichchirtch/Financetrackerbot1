import { useState } from 'react'
import MonthsGrid from "./MonthsGrid"
import ButtonBack from "../components/common/ButtonBack.jsx"
import { useNavigate } from 'react-router-dom'

export default function MonthsBoard() {

    const navigate = useNavigate()

    const currentYear = new Date().getFullYear()

    const [selectedYear, setSelectedYear] = useState(currentYear)

    const canGoBack = selectedYear > 2026

    const canGoForward =
        selectedYear < currentYear ||
        (selectedYear === currentYear && new Date().getMonth() === 11)

    const nextYear = () => {
        setSelectedYear(year => year + 1)
    }

    const prevYear = () => {
        setSelectedYear(year => year - 1)
    }

    return (
        <div>

            <div className="flex items-center justify-center gap-8 mt-8">

                {canGoBack && (
                    <button onClick={prevYear}>
                        ◀
                    </button>
                )}

                <h2 className="text-2xl font-bold text-gray-100">
                    {selectedYear}
                </h2>

                {canGoForward && (
                    <button onClick={nextYear}>
                        ▶
                    </button>
                )}

            </div>

            <MonthsGrid
                year={selectedYear}
                onSelect={(month) => navigate(`/balance/${month}`)}
            />

            <div className="flex justify-center mt-6">
                <ButtonBack />
            </div>

        </div>
    )
}


