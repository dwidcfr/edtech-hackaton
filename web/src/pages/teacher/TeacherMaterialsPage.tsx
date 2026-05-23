import { IconFileTypeDoc, IconFileTypePdf, IconPresentation, IconUpload } from '@tabler/icons-react';

const materials = [
  { Icon: IconFileTypePdf, color: '#E24B4A', name: 'Функции и графики.pdf', group: 'Математика A', date: '20.05' },
  { Icon: IconFileTypeDoc, color: '#185FA5', name: 'Квадратные уравнения.docx', group: 'Математика A, B', date: '15.05' },
  { Icon: IconFileTypePdf, color: '#E24B4A', name: 'Периодическая таблица.pdf', group: 'Химия A', date: '10.05' },
  { Icon: IconPresentation, color: '#BA7517', name: 'Введение в химию.ppt', group: 'Химия A', date: '01.05' },
];

export function TeacherMaterialsPage() {
  return (
    <>
      <div className="section-header">
        <div className="section-title">Учебные материалы</div>
        <button type="button" className="btn btn-primary">
          <IconUpload size={16} />
          Загрузить
        </button>
      </div>

      <div className="upload-zone" style={{ marginBottom: 14 }}>
        <IconUpload size={24} style={{ marginBottom: 8, color: 'var(--color-text-tertiary)', display: 'block', margin: '0 auto 8px' }} />
        Перетащите файл или нажмите для загрузки
        <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginTop: 4 }}>PDF, DOCX, PPT, видео</div>
      </div>

      <div className="card">
        <div className="card-title">Загруженные материалы</div>
        <table className="table">
          <thead>
            <tr>
              <th>Название</th>
              <th>Группа</th>
              <th>Дата</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((m) => (
              <tr key={m.name}>
                <td>
                  <m.Icon size={14} color={m.color} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  {m.name}
                </td>
                <td>{m.group}</td>
                <td>{m.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
