import React from 'react';
import '../style/Ex01_SubjectList.css';

const subjects = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

class SubjectList extends React.Component {
  render() {
    return (
      <div className="subject-list-container">
        <h1 >
          <span role="img" aria-label="books" style={{marginRight: 12}}>📚</span>
          Danh sách môn học
        </h1>
        {subjects.map((subject, idx) => (
          <div key={idx} className="subject-item">
            {subject}
          </div>
        ))}
      </div>
    );
  }
}

export default SubjectList;