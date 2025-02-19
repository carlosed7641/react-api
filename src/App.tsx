import { DataProvider } from "./components/provider/DataProvider"
import { TodoPage } from "./pages/TodoPage"

export const App = () => {

  return (
    <>
      <DataProvider>
        <TodoPage />
      </DataProvider>
    </>
  )
}