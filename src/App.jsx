import { useState } from 'react'

function App() {
  const [records, setRecords] = useState([])

  const [newStudyDetail, setNewStudyDetail] = useState("")
  const [newStudyHour, setNewStudyHour] = useState("")
  const [error, setError] = useState("");

  const totalTime = records.reduce(
    (accumulator, currentValue) => accumulator + parseInt(currentValue.time),
    0
  )

  const onChangeStudyDetailInput = event => setNewStudyDetail(event.target.value)
  const onChangeStudyHourInput = event => setNewStudyHour(event.target.value)

  const onClickAdd = () => {
    if (newStudyDetail === "" || newStudyHour === "") {
      setError("入力されていないの項目があります")
      return
    }
    setError("")

    const newRecord = { title: newStudyDetail, time: newStudyHour }
    const newRecords = [...records, newRecord]

    setRecords(newRecords)

    setNewStudyDetail("")
    setNewStudyHour("")
  }

  return (
    <>
    <h1>学習記録一覧</h1>
    <div>
      <div>
        学習内容
        <input value={newStudyDetail} onChange={onChangeStudyDetailInput}></input>
      </div>
      <div>
        学習時間
        <input type="number" value={newStudyHour} onChange={onChangeStudyHourInput}></input>
        時間
      </div>
      <div>
        <p>
          入力されている学習内容：{newStudyDetail}
        </p>
        <p>
          入力されている学習時間：{newStudyHour}時間
        </p>
      </div>
    </div>
    <div>
      <ul>
        {records.map((item, index) => {
          return(
            <li key={index}>
              <p>{item.title} {item.time}時間</p>
            </li>
          )
        })}
      </ul>
      <div>
        <button onClick={onClickAdd}>登録</button>
        {error && "入力されていない項目があります"}
      </div>
      <div>
        <p>
          合計時間 {totalTime} / 1000 (h)
        </p>
      </div>
    </div>
    </>
  )
}

export default App
