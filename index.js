const express = require('express');
const { Pool } = require('pg');

const app = express();
// Render는 자동으로 PORT 환경변수를 주입합니다. 로컬 테스트를 위해 3000번도 함께 설정합니다.
const port = process.env.PORT || 3000;

// Neon 데이터베이스 연결 설정
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false // Neon 등 클라우드 DB는 보통 SSL 접속을 요구합니다.
  }
});

app.get('/', async (req, res) => {
  try {
    // DB 연결 후 test 테이블에서 하나의 레코드만 조회
    const result = await pool.query('SELECT name FROM test LIMIT 1');
    
    // 데이터가 존재하는 경우와 없는 경우를 나눠서 처리
    if (result.rows.length > 0) {
      const userName = result.rows[0].name;
      res.send(`<h1>HELLO ${userName}</h1>`);
    } else {
      res.send('<h1>HELLO (테이블에 데이터가 없습니다)</h1>');
    }
  } catch (err) {
    console.error('Database connection error:', err);
    res.status(500).send('데이터베이스 연결 중 오류가 발생했습니다.');
  }
});

app.listen(port, () => {
  console.log(`서버가 포트 ${port}에서 실행 중입니다.`);
});
