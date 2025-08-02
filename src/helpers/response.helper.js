const errorResponse = (res, error) => {
  console.log(error)
  res.status(500).json({
    success: false,
    message: "something went wrong",
    data: error,
  });
}

module.exports = errorResponse;
