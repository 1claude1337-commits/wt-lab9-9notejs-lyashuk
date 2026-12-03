function getPlayersCount(players) {
  return players.length;
}

function getActivePlayersCount(players) {
  return players.filter((player) => player.isActive).length;
}

module.exports = {
  getPlayersCount,
  getActivePlayersCount
};