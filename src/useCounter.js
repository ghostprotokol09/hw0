import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { devtools } from 'zustand/middleware';
import { persist } from 'zustand/middleware';

const useCounter = create(persist(devtools(immer((set) => {
    return {
        count: 0,
        incrementCount: () => {
            set(state => {
                state.count++
            })
        },
        decrementCount: () => {
            set(state => {
                if (state.count > 0) state.count--
            })
        },
        decrementFive: () => {
            set(state => {
                if (state.count - 5 >= 0) {
                    state.count - 5
                }else{
                    state.count = 0
                }
            })
        },
        incrementFive: () => {
               set(state => {
                if (state.count + 5 <= 15) {
                    state.count + 5;
                }else{
                    state.count = 15;
                }
            })
        },
        reset: () => {
            set(state => {
                state.count = 0
            })
        }
    }
}))));

export default useCounter;
