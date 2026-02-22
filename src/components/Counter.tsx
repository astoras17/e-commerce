import { increment } from "../state/counter/counterSlice";
import { decrement } from "../state/counter/counterSlice";
import type { RootState } from "../state/store"
import { useDispatch, useSelector } from "react-redux"


const counter = () => {
    const count = useSelector((state: RootState) => state.counter.value)
    const dispach = useDispatch();

    return <div>
        <h2>
            {count}

            <div>
            <button onClick={() => dispach(increment())}> Increment </button>
            <button onClick={() => dispach(decrement())}> Decrement </button>
            </div>

        </h2>

    </div>
}

export default counter