import { useEffect, useState } from "react";

type Theme = "theme-1" | "theme-2" | "theme-3";

function App() {
    const [expression, setExpression] = useState("");
    const [result, setResult] = useState("");

    // =====================
    // THEME HANDLING
    // =====================
    useEffect(() => {
        const body = document.body;

        const savedTheme = localStorage.getItem("theme") as Theme | null;

        if (savedTheme) {
            body.classList.add(savedTheme);
        }

        const setTheme = (theme: Theme) => {
            body.classList.remove("theme-1", "theme-2", "theme-3");
            body.classList.add(theme);
            localStorage.setItem("theme", theme);
        };

        const themeOne =
            document.querySelector<HTMLInputElement>("#theme__one");
        const themeTwo =
            document.querySelector<HTMLInputElement>("#theme__two");
        const themeThree =
            document.querySelector<HTMLInputElement>("#theme__three");

        const t1 = () => setTheme("theme-1");
        const t2 = () => setTheme("theme-2");
        const t3 = () => setTheme("theme-3");

        themeOne?.addEventListener("click", t1);
        themeTwo?.addEventListener("click", t2);
        themeThree?.addEventListener("click", t3);

        return () => {
            themeOne?.removeEventListener("click", t1);
            themeTwo?.removeEventListener("click", t2);
            themeThree?.removeEventListener("click", t3);
        };
    }, []);

    // =====================
    // CALCULATION (ONLY ON '=')
    // =====================
    const calculate = (exp: string) => {
        try {
            const clean = exp.replace(/x/g, "*");

            if (!/^[0-9+\-*/.() ]+$/.test(clean)) return "error";

            const answer = Function(
                '"use strict"; return (' + clean + ")",
            )() as number;

            if (!isFinite(answer)) return "error";

            return String(answer);
        } catch {
            return "error";
        }
    };

    // =====================
    // INPUT HANDLER
    // =====================
    const appendValue = (val: string | number) => {
        const value = String(val);

        const operators = ["+", "-", "x", "/"];
        const lastChar = expression.slice(-1);

        if (operators.includes(lastChar) && operators.includes(value)) return;

        setExpression((prev) => prev + value);
    };

    // =====================
    // DELETE
    // =====================
    const handleDelete = () => {
        setExpression((prev) => prev.slice(0, -1));
        setResult("");
    };

    // =====================
    // RESET
    // =====================
    const handleReset = () => {
        setExpression("");
        setResult("");
    };

    // =====================
    // EQUALS (=)
    // =====================
    const handleCalculate = () => {
        const output = calculate(expression);
        setResult(output);
    };

    // =====================
    // UI
    // =====================
    return (
        <main>
            <section className="calc">
                {/* HEADER */}
                <section className="calc__header">
                    <h1>calc</h1>

                    <div className="calc__theme">
                        <h2>theme</h2>

                        <div className="calc--themes">
                            <div>
                                <label>1</label>
                                <input
                                    type="radio"
                                    name="themes"
                                    id="theme__one"
                                    defaultChecked
                                />
                            </div>

                            <div>
                                <label>2</label>
                                <input
                                    type="radio"
                                    name="themes"
                                    id="theme__two"
                                />
                            </div>

                            <div>
                                <label>3</label>
                                <input
                                    type="radio"
                                    name="themes"
                                    id="theme__three"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* DISPLAY */}
                <section className="calc__display result">
                    {/* shows typed expression */}
                    <p id="result">{expression}</p>

                    {/* ONLY updates on "=" */}
                    <p id="result-val" className="val">
                        {result}
                    </p>
                </section>

                {/* BUTTONS */}
                <section className="calc__buttons">
                    {[1, 2, 3].map((num) => (
                        <div
                            key={num}
                            className="buttons operators"
                            onClick={() => appendValue(num)}
                        >
                            <p>{num}</p>
                        </div>
                    ))}

                    <div
                        className="buttons commands buttons--del"
                        onClick={handleDelete}
                    >
                        <p>del</p>
                    </div>

                    {[4, 5, 6].map((num) => (
                        <div
                            key={num}
                            className="buttons operators"
                            onClick={() => appendValue(num)}
                        >
                            <p>{num}</p>
                        </div>
                    ))}

                    <div
                        className="buttons operators"
                        onClick={() => appendValue("+")}
                    >
                        <p>+</p>
                    </div>

                    {[7, 8, 9].map((num) => (
                        <div
                            key={num}
                            className="buttons operators"
                            onClick={() => appendValue(num)}
                        >
                            <p>{num}</p>
                        </div>
                    ))}

                    <div
                        className="buttons operators"
                        onClick={() => appendValue("-")}
                    >
                        <p>-</p>
                    </div>

                    <div
                        className="buttons operators"
                        onClick={() => appendValue(".")}
                    >
                        <p>.</p>
                    </div>

                    <div
                        className="buttons operators"
                        onClick={() => appendValue(0)}
                    >
                        <p>0</p>
                    </div>

                    <div
                        className="buttons operators"
                        onClick={() => appendValue("x")}
                    >
                        <p>x</p>
                    </div>

                    <div
                        className="buttons operators"
                        onClick={() => appendValue("/")}
                    >
                        <p>/</p>
                    </div>

                    <div
                        className="buttons commands buttons--reset"
                        onClick={handleReset}
                    >
                        <p>reset</p>
                    </div>

                    <div
                        className="buttons commands buttons--result"
                        onClick={handleCalculate}
                    >
                        <p>=</p>
                    </div>
                </section>
            </section>
        </main>
    );
}

export default App;
