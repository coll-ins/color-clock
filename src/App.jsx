import { format, compareAsc} from "date-fns";
import './App.css'

function App() {
  const dates = [
  new Date(1995, 6, 2),
  new Date(1987, 1, 11),
  new Date(1989, 6, 10),
];
dates.sort(compareAsc);
//=> [
//   Wed Feb 11 1987 00:00:00,
//   Mon Jul 10 1989 00:00:00,
//   Sun Jul 02 1995 00:00:00
// ]

  return (
    <div className="App">
      <div className="clock-card">
        <p className="label">Today's Date</p>
        <p className="date">{format(new Date(2026, 6, 5), 'MM/dd/yyyy')}</p>
      </div>
    </div>
  )
}

export default App
