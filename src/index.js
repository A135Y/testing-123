function main() {
  console.log('sameorder is running');
}

if (require.main === module) {
  main();
}

module.exports = { main };
