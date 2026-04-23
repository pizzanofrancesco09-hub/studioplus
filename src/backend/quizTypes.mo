module {
  public type QuizType = {
    #multipleChoice;
    #trueFalse;
  };

  public type QuizQuestion = {
    id : Text;
    questionText : Text;
    quizType : QuizType;
    options : [Text];
    correctOptionIndex : Nat;
  };
};
