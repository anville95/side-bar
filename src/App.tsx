import ImageButton from "./components/ImageButton";
import SideBar from "./components/SideBar";
import TextButton from "./components/TextButton";

function App() {
    return (
        <div>
            <SideBar resizeable title="Side Menu From Anville">
                <TextButton value="CLICK_ME" />
                <ImageButton src="vite.svg" value="CLICK_ME_2" />
            </SideBar>
        </div>
    )
}

export default App;
