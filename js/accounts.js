/* ============================================================
 * 账号配置（独立文件，集中管理，便于修改）
 *
 * 密码不写入源码：仅保存口令的 SHA-256 哈希，登录时对输入实时哈希后比对。
 * 修改账号 / 重置口令：用任意 SHA-256 工具计算新口令的十六进制哈希，替换下方
 * DEMO_PASS_HASH 或对应账号的 passHash 即可。例如 Node：
 *   require('crypto').createHash('sha256').update('新口令','utf8').digest('hex')
 *
 * 说明：这是纯前端原型的本地校验。哈希仍可被查看、弱口令仍可被爆破、前端校验
 *      可被绕过，仅用于避免明文外泄，不等同于后端认证。正式环境请改用后端登录。
 * ============================================================ */

/* 演示账号统一口令的 SHA-256（不保存明文）。 */
const DEMO_PASS_HASH = '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92';

/* 教师账号；每门课配一位主讲 + 一位助教，共同答疑 */
const TEACHERS = [
  { id: 't-math', name: '张老师', username: 'gaoshu', passHash: DEMO_PASS_HASH, courseId: 'math', courseName: '高等数学' },
  { id: 't-math2', name: '陈老师', username: 'gaoshu2', passHash: DEMO_PASS_HASH, courseId: 'math', courseName: '高等数学' },
  { id: 't-physics', name: '刘老师', username: 'wuli', passHash: DEMO_PASS_HASH, courseId: 'physics', courseName: '大学物理' },
  { id: 't-physics2', name: '赵老师', username: 'wuli2', passHash: DEMO_PASS_HASH, courseId: 'physics', courseName: '大学物理' }
];

/* 学生账号：同一班级多名学生可分别登录，答题、错题、提问按账号隔离 */
const STUDENTS = [
  { id: 's1', name: '李同学', username: 'student', passHash: DEMO_PASS_HASH },
  { id: 's2', name: '王一', username: 'wangyi', passHash: DEMO_PASS_HASH },
  { id: 's3', name: '苏晴', username: 'suqing', passHash: DEMO_PASS_HASH },
  { id: 's4', name: '邓超', username: 'dengchao', passHash: DEMO_PASS_HASH },
  { id: 's5', name: '赵敏', username: 'zhaomin', passHash: DEMO_PASS_HASH },
  { id: 's6', name: '周航', username: 'zhouhang', passHash: DEMO_PASS_HASH }
];
const STUDENT_ACCOUNT = STUDENTS[0];

/** 计算输入口令的 SHA-256 十六进制哈希（浏览器原生 crypto.subtle，localhost 与 file:// 均可用） */
async function hashPassword(text) {
  const data = new TextEncoder().encode(String(text == null ? '' : text));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}
