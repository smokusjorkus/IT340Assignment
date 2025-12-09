import React from "react";
import { Link } from "react-router-dom";

const SideBar = () => {
  return (
    <div>
      <h2>HeheHaha</h2>

      {/* 1. Matches route: /NameCardAct */}
      <Link to="/NameCardAct">
        <button>Name Plate</button>
      </Link>

      {/* 2. Matches route: /ShoppingActivity (Assuming this is the counter/shopping one) */}
      <Link to="/ShoppingActivity">
        <button>Shopping / Counter</button>
      </Link>

      {/* 3. FIX: Added 'to="/MidtermExam"' to match your route */}
      <Link to="/MidtermExam">
        <button>Midterm</button>
      </Link>

      {/* 4. Matches route: /CalculatorActivity */}
      <Link to="/CalculatorActivity">
        <button>Calculator</button>
      </Link>

      {/* 5. Placeholder (Make sure you create a route for this later) */}
      <Link to="/UseContextActivity">
        <button>useContext & useReducer Act</button>
      </Link>
    </div>
  );
};

export default SideBar;
