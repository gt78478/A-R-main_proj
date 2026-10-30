import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  name: '',
  date: '',
  time: '',
  place: '',
  category: '',
  description: '',
}

function AddEvent({ onAdd }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Укажите название'
    if (!form.date) nextErrors.date = 'Укажите дату'
    if (!form.time) nextErrors.time = 'Укажите время'
    if (!form.place.trim()) nextErrors.place = 'Укажите место'
    if (!form.category.trim()) nextErrors.category = 'Укажите категорию'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    onAdd({
      ...form,
      id: `local-${Date.now()}`,
      name: form.name.trim(),
      place: form.place.trim(),
      category: form.category.trim(),
      description: form.description.trim() || 'Описание не указано',
    })
    navigate('/events')
  }

  return (
    <>
      <div className="page-head">
        <h1>Добавить мероприятие</h1>
        <p>Заполните информацию о новом событии.</p>
      </div>

      <form className="event-form" onSubmit={handleSubmit} noValidate>
        <label className="form-field">
          Название
          <input name="name" value={form.name} onChange={handleChange} />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </label>

        <div className="form-row">
          <label className="form-field">
            Дата
            <input type="date" name="date" value={form.date} onChange={handleChange} />
            {errors.date && <span className="form-error">{errors.date}</span>}
          </label>

          <label className="form-field">
            Время
            <input type="time" name="time" value={form.time} onChange={handleChange} />
            {errors.time && <span className="form-error">{errors.time}</span>}
          </label>
        </div>

        <label className="form-field">
          Место
          <input name="place" value={form.place} onChange={handleChange} />
          {errors.place && <span className="form-error">{errors.place}</span>}
        </label>

        <label className="form-field">
          Категория
          <input name="category" value={form.category} onChange={handleChange} />
          {errors.category && <span className="form-error">{errors.category}</span>}
        </label>

        <label className="form-field">
          Описание
          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
          />
        </label>

        <button className="button" type="submit">
          Добавить мероприятие
        </button>
      </form>
    </>
  )
}

export default AddEvent
