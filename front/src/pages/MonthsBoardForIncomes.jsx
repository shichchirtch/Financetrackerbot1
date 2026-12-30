import {useSelector, useDispatch} from 'react-redux'
import {useState, useEffect} from 'react'
import MonthsGrid from './MonthsGrid'
import ButtonBack from '../components/common/ButtonBack'
import ReportMonthIncomes from './ReportMonthIncomes'
import {getUserIncomes} from "../app/getUserIncomes";
import {setIncome} from "../features/incomes/incomesSlice";


export default function MonthsBoardForIncomes() {
    const dispatch = useDispatch()
    const user_id = useSelector(state => state.user.account?.user_id)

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

    const dohodList = useSelector(
        state => state.incomesUser.dohodList
    )

    console.log('DOHOD List = ', {dohodList})
    const [activeMonth, setActiveMonth] = useState(null)
    const [loading, setLoading] = useState(false)

    // 🔥 Когда выбран месяц — загружаем данные
    useEffect(() => {
        if (!activeMonth || !user_id) return

        async function loadMonth() {

            try {
                setLoading(true)

                const data = await getUserIncomes(
                    `/api/incomes/${user_id}/${activeMonth}`
                )
                console.log("FROM BACKEND:", data)

                dispatch(setIncome({
                    incomes: data.incomes,
                    total: data.total
                }))

                // console.log("Redux after setIncome:", dohodList)


            } catch (err) {
                console.error("Ошибка загрузки доходов", err)
            } finally {
                setLoading(false)
            }
        }

        loadMonth()

    }, [activeMonth, user_id, dispatch])

    // 1️⃣ Пока месяц не выбран — показываем календарь
    if (!activeMonth) {
        return (
            <div>
                <div className="flex items-center justify-center gap-8 mt-8">
                    {canGoBack && (
                        <button onClick={prevYear}>
                            ◀
                        </button>
                    )}

                    <h2 className="text-[30px] font-bold text-gray-100">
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
                    onSelect={setActiveMonth}/>

                <div className="flex justify-center">
                    <ButtonBack/>
                </div>
            </div>
        )
    }

    // 2️⃣ Если грузим
    if (loading) {
        return <div className="text-center mt-20 text-white">Loading...</div>
    }

    // 3️⃣ Показ отчёта
    return (
        <ReportMonthIncomes
            month={activeMonth}
            onBack={() => setActiveMonth(null)}
        />
    )
}

