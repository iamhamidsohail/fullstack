
import Index from "./main/index";
import Footer from "./components/footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Main Content */}
      <div className="flex-grow">
        <Index />
      </div>

      
      <Footer />

    </div>
  );
}

export default App;