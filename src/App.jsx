import React from "react";
import TodoApp from "./components/Todo/TodoApp";
import UserForm from "./components/Forms/UserForm";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import CountdownTimer from "./components/Timer/CountdownTimer";
import SearchLists from "./components/Search/SearchLists";

function App() {
    return (
        <div style={{ padding: "20px" }}>
            <h1>Interview Assessment Project</h1>

            <section>
                <TodoApp />
            </section>

            <section>
                <UserForm />
            </section>

            <section>
                <MultiProgressBar />
            </section>

            <section>
                <CountdownTimer />
            </section>

            <section>
                <SearchLists />
            </section>
        </div>
    );
}

export default App;