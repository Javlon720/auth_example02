export default `insert into users(name ,age, email, password , gender) values($1,$2,$3,$4,$5)
returning id , name , age, email`