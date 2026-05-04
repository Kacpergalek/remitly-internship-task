
if [ -z "$1" ]; then
  echo "Błąd: Podaj numer portu. Przykład: ./run.sh 8080"
  exit 1
fi


export APP_PORT=$1
docker-compose up --build