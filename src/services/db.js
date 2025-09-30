import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('gestao.db');

export function init() {
  db.transaction(tx => {
    tx.executeSql(
      'create table if not exists products (id integer primary key not null, name text, quantity integer);'
    );
  });
}

export function addSampleProduct() {
  return new Promise((res, rej) => {
    db.transaction(tx => {
      tx.executeSql('select count(*) as c from products', [], (_, { rows }) => {
        if (rows._array[0].c === 0) {
          tx.executeSql('insert into products (name, quantity) values (?, ?)', ['Caneta', 10], () => res(true));
        } else res(true);
      });
    });
  });
}

export function listProducts() {
  return new Promise((res, rej) => {
    db.transaction(tx => {
      tx.executeSql('select * from products', [], (_, { rows }) => res(rows._array), (t, e) => rej(e));
    });
  });
}

// initialize on module load
init();
