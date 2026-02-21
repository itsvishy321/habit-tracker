package com.habitracker.repository;

import com.habitracker.entity.Completion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface CompletionRepository extends JpaRepository<Completion, Long> {

    Optional<Completion> findByHabitIdAndDate(Long habitId, LocalDate date);

    List<Completion> findByHabitIdAndDateBetween(Long habitId, LocalDate from, LocalDate to);

    @Query("SELECT c FROM Completion c WHERE c.habit.id IN :habitIds AND c.date BETWEEN :from AND :to")
    List<Completion> findByHabitIdsAndDateBetween(
        @Param("habitIds") List<Long> habitIds,
        @Param("from") LocalDate from,
        @Param("to") LocalDate to
    );

    void deleteByHabitIdAndDate(Long habitId, LocalDate date);

    boolean existsByHabitIdAndDate(Long habitId, LocalDate date);
}
