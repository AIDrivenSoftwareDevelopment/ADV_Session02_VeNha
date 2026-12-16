const { todayLocal } = require('./filters');

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = todayLocal(now);
  const counts = {};
  for (const task of tasks) {
    if (task.done === true) {
      continue;
    }
    if (typeof task.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(task.due)) {
      continue;
    }
    if (task.due < today) {
      const cleaned = typeof task.assignee === 'string' ? task.assignee.trim() : '';
      const assignee = cleaned.length > 0 ? cleaned : 'Chưa giao';
      counts[assignee] = (counts[assignee] || 0) + 1;
    }
  }
  return counts;
}
module.exports = { countOverdueByAssignee };
